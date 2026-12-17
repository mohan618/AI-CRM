import Lead from "../models/Lead.js";
import Contact from "../models/Contact.js";
import Note from "../models/Note.js";
import Task from "../models/Task.js";

// ==========================================
// GLOBAL SEARCH CONFIGURATION
// ==========================================

const RESULT_LIMIT = 5;
const MIN_SEARCH_LENGTH = 2;
const MAX_SEARCH_LENGTH = 100;

// Escape special regex characters
const escapeRegex = (text) => {
    return text.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
    );
};

// ==========================================
// GLOBAL SEARCH
// ==========================================

export const globalSearch = async (req, res) => {
    try {
        const userId = req.user._id;
        const { q } = req.query;

        // Validate search input
        if (typeof q !== "string") {
            return res.status(400).json({
                success: false,
                message: "Search query is required",
            });
        }

        const query = q.trim();

        // Minimum search length
        if (query.length < MIN_SEARCH_LENGTH) {
            return res.status(400).json({
                success: false,
                message: "Enter at least 2 characters",
            });
        }

        // Maximum search length
        if (query.length > MAX_SEARCH_LENGTH) {
            return res.status(400).json({
                success: false,
                message:
                    "Search query cannot exceed 100 characters",
            });
        }

        // Case-insensitive literal search
        const searchRegex = new RegExp(
            escapeRegex(query),
            "i"
        );

        // Search all collections in parallel
        const [
            leads,
            contacts,
            notes,
            tasks,
        ] = await Promise.all([

            // ==========================================
            // 1. SEARCH LEADS
            // ==========================================

            Lead.find({
                user: userId,

                $or: [
                    { name: searchRegex },
                    { company: searchRegex },
                    { email: searchRegex },
                    { phone: searchRegex },
                    { status: searchRegex },
                    { priority: searchRegex },
                    { source: searchRegex },
                ],
            })
                .select(
                    "name company email phone status priority source value"
                )
                .sort({
                    updatedAt: -1,
                    _id: -1,
                })
                .limit(RESULT_LIMIT)
                .lean(),

            // ==========================================
            // 2. SEARCH CONTACTS
            // ==========================================

            Contact.find({
                user: userId,

                $or: [
                    { name: searchRegex },
                    { company: searchRegex },
                    { email: searchRegex },
                    { phone: searchRegex },
                    { title: searchRegex },
                    { tags: searchRegex },
                ],
            })
                .select(
                    "name company email phone title tags favorite"
                )
                .sort({
                    favorite: -1,
                    updatedAt: -1,
                    _id: -1,
                })
                .limit(RESULT_LIMIT)
                .lean(),

            // ==========================================
            // 3. SEARCH NOTES
            // ==========================================

            Note.find({
                user: userId,
                content: searchRegex,
            })
                .select(
                    "content pinned createdAt"
                )
                .sort({
                    pinned: -1,
                    updatedAt: -1,
                    _id: -1,
                })
                .limit(RESULT_LIMIT)
                .lean(),

            // ==========================================
            // 4. SEARCH FOLLOW-UP TASKS
            // ==========================================

            Task.find({
                user: userId,

                $or: [
                    { title: searchRegex },
                    { description: searchRegex },
                    { status: searchRegex },
                    { priority: searchRegex },
                ],
            })
                .select(
                    "title description status priority dueDate"
                )
                .sort({
                    updatedAt: -1,
                    _id: -1,
                })
                .limit(RESULT_LIMIT)
                .lean(),
        ]);

        // ==========================================
        // FORMAT SEARCH RESULTS
        // ==========================================

        const results = {

            leads: leads.map((lead) => ({
                _id: lead._id,
                name: lead.name,
                company: lead.company,
                email: lead.email,
                phone: lead.phone,
                status: lead.status,
                priority: lead.priority,
                source: lead.source,
                value: lead.value,
            })),

            contacts: contacts.map((contact) => ({
                _id: contact._id,
                name: contact.name,
                company: contact.company,
                email: contact.email,
                phone: contact.phone,
                title: contact.title,
                tags: contact.tags,
                favorite: contact.favorite,
            })),

            notes: notes.map((note) => ({
                _id: note._id,

                content:
                    note.content.length > 150
                        ? note.content.slice(0, 150) + "..."
                        : note.content,

                pinned: note.pinned,
                createdAt: note.createdAt,
            })),

            tasks: tasks.map((task) => ({
                _id: task._id,
                title: task.title,

                description:
                    (task.description || "").slice(0, 150),

                status: task.status,
                priority: task.priority,
                dueDate: task.dueDate,
            })),
        };

        // Count returned results
        const totalResults =
            results.leads.length +
            results.contacts.length +
            results.notes.length +
            results.tasks.length;

        // Send Search Response
        return res.status(200).json({
            success: true,
            query,
            totalResults,
            results,
        });

    } catch (error) {
        console.error(
            "Global Search Error:",
            error.name
        );

        return res.status(500).json({
            success: false,
            message: "Could not perform search",
        });
    }
};