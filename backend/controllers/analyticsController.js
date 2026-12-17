import Lead from "../models/Lead.js";
import Contact from "../models/Contact.js";
import Task from "../models/Task.js";

const IST_OFFSET = 330 * 60 * 1000;
const DAY = 24 * 60 * 60 * 1000;

const MONTH_NAMES = [
    "Jan", "Feb", "Mar", "Apr",
    "May", "Jun", "Jul", "Aug",
    "Sep", "Oct", "Nov", "Dec",
];

// Convert date to Indian calendar date
const getIndiaDate = (date) => {
    return new Date(
        new Date(date).getTime() + IST_OFFSET
    );
};

// Calculate percentage growth
const calculateGrowth = (current, previous) => {
    if (previous === 0) {
        return current === 0 ? 0 : null;
    }

    return Number(
        (((current - previous) / previous) * 100)
            .toFixed(1)
    );
};

// Calculate conversion rate
const calculateConversion = (won, lost) => {
    const total = won + lost;

    return total > 0
        ? Math.round((won / total) * 100)
        : 0;
};

// ==========================================
// 1. REUSABLE ANALYTICS FUNCTION
// ==========================================

export const buildAnalytics = async (userId) => {
    const stages = [
        "New",
        "Qualified",
        "Proposal",
        "Won",
        "Lost",
    ];

    const now = new Date();
    const indiaNow = getIndiaDate(now);

    const currentYear = indiaNow.getUTCFullYear();
    const currentMonth = indiaNow.getUTCMonth();

    // Start of today in IST
    const todayStart = new Date(
        Date.UTC(
            currentYear,
            currentMonth,
            indiaNow.getUTCDate()
        ) - IST_OFFSET
    );

    // Last 7 calendar days including today
    const currentWeekStart = new Date(
        todayStart.getTime() - 6 * DAY
    );

    // Previous 7 calendar days
    const previousWeekStart = new Date(
        currentWeekStart.getTime() - 7 * DAY
    );

    // Fetch dashboard data in parallel
    const [
        leads,
        totalContacts,
        openTaskList,
        latestLeads,
    ] = await Promise.all([

        Lead.find({
            user: userId,
        })
            .select(
                "status value createdAt wonAt lostAt"
            )
            .lean(),

        Contact.countDocuments({
            user: userId,
        }),

        Task.find({
            user: userId,
            status: {
                $in: ["Pending", "In Progress"],
            },
        })
            .select("dueDate status")
            .lean(),

        Lead.find({
            user: userId,
        })
            .select(
                "name company status value updatedAt"
            )
            .sort({
                updatedAt: -1,
                _id: -1,
            })
            .limit(6)
            .lean(),
    ]);

    // Initialize pipeline statistics
    const stageData = Object.fromEntries(
        stages.map((stage) => [
            stage,
            {
                stage,
                count: 0,
                value: 0,
            },
        ])
    );

    // Revenue statistics
    let revenueWon = 0;
    let pipelineValue = 0;

    let weeklyRevenue = 0;
    let previousWeeklyRevenue = 0;

    let weeklyWon = 0;
    let weeklyLost = 0;

    let previousWeeklyWon = 0;
    let previousWeeklyLost = 0;

    let openDeals = 0;

    // Track older deals without closing dates
    let undatedWonCount = 0;
    let undatedWonValue = 0;
    let undatedLostCount = 0;

    // ==========================================
    // MONTHLY ANALYTICS
    // ==========================================

    const monthlyTrend = [];
    const monthlyMap = new Map();

    for (let i = 5; i >= 0; i--) {
        const date = new Date(
            Date.UTC(
                currentYear,
                currentMonth - i,
                1
            )
        );

        const year = date.getUTCFullYear();
        const month = date.getUTCMonth();

        const key = `${year}-${month}`;

        const item = {
            month: MONTH_NAMES[month],
            year,
            leads: 0,
            won: 0,
            wonCount: 0,
            lostCount: 0,
        };

        monthlyTrend.push(item);
        monthlyMap.set(key, item);
    }

    // ==========================================
    // ANNUAL ANALYTICS
    // ==========================================

    const annualTrend = [];
    const annualMap = new Map();

    for (let i = 4; i >= 0; i--) {
        const year = currentYear - i;

        const item = {
            month: String(year),
            year,
            leads: 0,
            won: 0,
            wonCount: 0,
            lostCount: 0,
        };

        annualTrend.push(item);
        annualMap.set(year, item);
    }

    // ==========================================
    // PROCESS LEADS
    // ==========================================

    for (const lead of leads) {
        const value = Number(lead.value) || 0;

        // Stage-wise statistics
        if (stageData[lead.status]) {
            stageData[lead.status].count += 1;
            stageData[lead.status].value += value;
        }

        // Active pipeline
        if (
            ["New", "Qualified", "Proposal"]
                .includes(lead.status)
        ) {
            pipelineValue += value;
            openDeals += 1;
        }

        // Lead creation trends
        if (lead.createdAt) {
            const created = getIndiaDate(
                lead.createdAt
            );

            const year = created.getUTCFullYear();
            const month = created.getUTCMonth();

            const monthly = monthlyMap.get(
                `${year}-${month}`
            );

            const annual = annualMap.get(year);

            if (monthly) {
                monthly.leads += 1;
            }

            if (annual) {
                annual.leads += 1;
            }
        }

        // ==========================================
        // WON DEAL ANALYTICS
        // ==========================================

        if (lead.status === "Won") {
            revenueWon += value;

            // Older deals without actual winning date
            if (!lead.wonAt) {
                undatedWonCount += 1;
                undatedWonValue += value;
                continue;
            }

            const wonDate = new Date(lead.wonAt);

            // Current week calculations
            if (
                wonDate >= currentWeekStart &&
                wonDate <= now
            ) {
                weeklyRevenue += value;
                weeklyWon += 1;
            }

            // Previous week calculations
            if (
                wonDate >= previousWeekStart &&
                wonDate < currentWeekStart
            ) {
                previousWeeklyRevenue += value;
                previousWeeklyWon += 1;
            }

            // Monthly and annual won revenue
            const indiaWonDate = getIndiaDate(
                lead.wonAt
            );

            const year =
                indiaWonDate.getUTCFullYear();

            const month =
                indiaWonDate.getUTCMonth();

            const monthly = monthlyMap.get(
                `${year}-${month}`
            );

            const annual = annualMap.get(year);

            if (monthly) {
                monthly.won += value;
                monthly.wonCount += 1;
            }

            if (annual) {
                annual.won += value;
                annual.wonCount += 1;
            }
        }

        // ==========================================
        // LOST DEAL ANALYTICS
        // ==========================================

        if (lead.status === "Lost") {
            if (!lead.lostAt) {
                undatedLostCount += 1;
                continue;
            }

            const lostDate = new Date(
                lead.lostAt
            );

            // Current week lost deals
            if (
                lostDate >= currentWeekStart &&
                lostDate <= now
            ) {
                weeklyLost += 1;
            }

            // Previous week lost deals
            if (
                lostDate >= previousWeekStart &&
                lostDate < currentWeekStart
            ) {
                previousWeeklyLost += 1;
            }

            const indiaLostDate = getIndiaDate(
                lead.lostAt
            );

            const year =
                indiaLostDate.getUTCFullYear();

            const month =
                indiaLostDate.getUTCMonth();

            const monthly = monthlyMap.get(
                `${year}-${month}`
            );

            const annual = annualMap.get(year);

            if (monthly) {
                monthly.lostCount += 1;
            }

            if (annual) {
                annual.lostCount += 1;
            }
        }
    }

    // ==========================================
    // PIPELINE STATISTICS
    // ==========================================

    const pipeline = stages.map(
        (stage) => stageData[stage]
    );

    // Overall conversion rate
    const conversionRate = calculateConversion(
        stageData.Won.count,
        stageData.Lost.count
    );

    // Current weekly conversion rate
    const weeklyConversionRate =
        weeklyWon + weeklyLost > 0
            ? calculateConversion(
                weeklyWon,
                weeklyLost
            )
            : null;

    // Previous weekly conversion rate
    const previousWeeklyConversionRate =
        previousWeeklyWon + previousWeeklyLost > 0
            ? calculateConversion(
                previousWeeklyWon,
                previousWeeklyLost
            )
            : null;

    // Revenue growth percentage
    const revenueGrowth = calculateGrowth(
        weeklyRevenue,
        previousWeeklyRevenue
    );

    // Conversion difference in percentage points
    const conversionGrowth =
        weeklyConversionRate !== null &&
            previousWeeklyConversionRate !== null
            ? weeklyConversionRate -
            previousWeeklyConversionRate
            : null;

    // ==========================================
    // TASK ANALYTICS
    // ==========================================

    let overdueTasks = 0;
    let todayTasks = 0;
    let upcomingTasks = 0;
    let noDueDateTasks = 0;

    const todayKey = indiaNow
        .toISOString()
        .slice(0, 10);

    for (const task of openTaskList) {
        if (!task.dueDate) {
            noDueDateTasks += 1;
            continue;
        }

        const dueKey = getIndiaDate(
            task.dueDate
        )
            .toISOString()
            .slice(0, 10);

        if (dueKey < todayKey) {
            overdueTasks += 1;
        } else if (dueKey === todayKey) {
            todayTasks += 1;
        } else {
            upcomingTasks += 1;
        }
    }

    // ==========================================
    // RECENT LEAD ACTIVITY
    // ==========================================

    const recentLeads = latestLeads.map(
        (lead) => ({
            id: lead._id.toString(),
            name: lead.name,
            company: lead.company,
            status: lead.status,
            value: lead.value ?? 0,
            updatedAt: lead.updatedAt,
        })
    );

    // ==========================================
    // RETURN CALCULATED ANALYTICS
    // ==========================================

    return {
        success: true,

        stats: {
            totalLeads: leads.length,
            totalContacts,

            revenueWon,
            pipelineValue,
            openDeals,

            wonDeals: stageData.Won.count,
            lostDeals: stageData.Lost.count,

            conversionRate,

            weeklyRevenue,
            previousWeeklyRevenue,
            revenueGrowth,

            weeklyConversionRate,
            previousWeeklyConversionRate,
            conversionGrowth,

            openTasks: openTaskList.length,
            overdueTasks,
            todayTasks,
            upcomingTasks,
            noDueDateTasks,

            undatedWonCount,
            undatedWonValue,
            undatedLostCount,
        },

        pipeline,

        // Monthly data
        trend: monthlyTrend,

        // Annual data
        annualTrend,

        recentLeads,
    };
};

// ==========================================
// 2. DASHBOARD OVERVIEW API
// ==========================================

export const getOverview = async (req, res) => {
    try {
        const analytics = await buildAnalytics(
            req.user._id
        );

        return res.status(200).json(analytics);

    } catch (error) {
        console.error(
            "Dashboard analytics failed:",
            error.name,
            error.message
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard analytics",
        });
    }
};