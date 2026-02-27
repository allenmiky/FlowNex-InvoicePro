const express = require("express");
const { getSupabaseAdmin } = require("../lib/supabaseAdmin");
const { requireUser } = require("../lib/requireUser");

const router = express.Router();

router.post("/", requireUser, async (req, res) => {
  const { name, email, company } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "name and email are required" });
  }

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("clients")
    .insert({
      user_id: req.user.id,
      name,
      email,
      company: company ?? null
    })
    .select("id, name, email, company")
    .single();

  if (error) {
    return res.status(500).json({ message: error.message });
  }

  return res.status(201).json(data);
});

module.exports = { clientsRouter: router };
