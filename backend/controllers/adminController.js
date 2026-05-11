const db = require("../config/db");

const getAdminOverview = async (req, res) => {
  try {
    const [[{ totalUsers }]] = await db.query(
      "SELECT COUNT(*) AS totalUsers FROM users"
    );

    const [[{ totalRecyclers }]] = await db.query(
      "SELECT COUNT(*) AS totalRecyclers FROM users WHERE role = 'recycler'"
    );

    const [[{ totalBookings }]] = await db.query(
      "SELECT COUNT(*) AS totalBookings FROM bookings"
    );

    const [[{ pending }]] = await db.query(
      "SELECT COUNT(*) AS pending FROM bookings WHERE status = 'pending'"
    );

    const [[{ completed }]] = await db.query(
      "SELECT COUNT(*) AS completed FROM bookings WHERE status = 'completed'"
    );

    const [users] = await db.query(
      "SELECT id, name, email, role FROM users ORDER BY id DESC"
    );

    const [bookings] = await db.query(`
      SELECT b.id, u.name AS user_name, r.name AS recycler_name,
             b.status, b.address
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      LEFT JOIN users r ON b.recycler_id = r.id
      ORDER BY b.id DESC
    `);

    res.json({
      stats: {
        totalUsers,
        totalRecyclers,
        totalBookings,
        pending,
        completed,
      },
      users,
      bookings,
    });
  } catch (err) {
    console.error("[admin overview]", err);
    res.status(500).json({ message: "Failed to load admin data" });
  }
};

module.exports = { getAdminOverview };