import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export function Explore() {
  const [skills, setSkills] = useState([]);
  const [user, setUser] = useState(null);

  const [formData, setFormData] = useState({
    teachSkill: "",
    learnSkill: "",
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // 🔹 Fetch matches with optional filters
  const fetchSkills = async (filters = {}) => {
    try {
      // First, get all pending matches
      let query = supabase
        .from("matches")
        .select(
          `
          status,
          usera_id,
          user:usera_id(
            user_id,
            name,
            education
          ),
          swapskills:swapSkill_id(
            swapSkill_id,
            title,
            description,
            teachSkill,
            learnSkill,
            user_id
          )
          `
        )
        .eq("status", "pending");

      const { data, error } = await query;

      if (error) {
        console.error("Error fetching skills:", error);
        return;
      }

      let filteredData = data || [];

      // Apply client-side filtering if filters are provided
      // Logic: Find people who teach what YOU want to learn AND want to learn what YOU can teach
      if (filters.teachSkill || filters.learnSkill) {
        filteredData = filteredData.filter((item) => {
          if (!item.swapskills) return false;

          let matchesYourNeeds = true;
          let matchesTheirNeeds = true;

          // If you specified what you want to LEARN, find people who TEACH that
          if (filters.learnSkill && filters.learnSkill.trim() !== "") {
            matchesYourNeeds = item.swapskills.teachSkill
              ?.toLowerCase()
              .includes(filters.learnSkill.toLowerCase());
          }

          // If you specified what you can TEACH, find people who want to LEARN that
          if (filters.teachSkill && filters.teachSkill.trim() !== "") {
            matchesTheirNeeds = item.swapskills.learnSkill
              ?.toLowerCase()
              .includes(filters.teachSkill.toLowerCase());
          }

          return matchesYourNeeds && matchesTheirNeeds;
        });
      }

      // Filter out items with null swapskills
      filteredData = filteredData.filter((item) => item?.swapskills);

      setSkills(filteredData);
    } catch (err) {
      console.error("Unexpected error:", err);
    }
  };




  // initial load
  useEffect(() => {
    fetchSkills();
  }, []);

  // 🔹 update when typing in filter inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 run filter query
  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchSkills(formData);
    // If you want to use server-side filtering instead, use:
    // fetchSkillsServerSide(formData);
  };

  // 🔹 Clear filters
  const handleClearFilters = () => {
    setFormData({ teachSkill: "", learnSkill: "" });
    fetchSkills();
  };

  // 🔹 match button
  const handleSubmit = async (e, skill_id, local_userb_id) => {
    e.preventDefault();
    
    if (!user) {
      alert("Please log in to match with skills");
      return;
    }

    try {
      const { error } = await supabase
        .from("matches")
        .update({ status: "ongoing", userb_id: local_userb_id })
        .eq("swapSkill_id", skill_id)
        .eq("status", "pending")
        .is("userb_id", null);

      if (error) {
        console.error("Error updating match:", error);
        alert("Error submitting match. Please try again.");
      } else {
        setSkills((prev) =>
          prev.filter((item) => item.swapskills.swapSkill_id !== skill_id)
        );
        alert("Match Submitted!");
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      alert("Error submitting match. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 to-blue-400 flex-col">
      {/* Filter Bar */}
      <div className="bg-gray-800 h-auto py-6 items-center flex flex-wrap">
        <div className="pl-20 flex-1">
          <h2 className="text-6xl italic font-semibold text-white">
            Explore{" "}
            <p className="text-lg text-italic">
              Discover, share & master new skills
            </p>
          </h2>
        </div>
        <form
          onSubmit={handleFilterSubmit}
          className="flex items-center mt-2 max-w-2xl bg-gray-800 text-white rounded-xl py-6 px-6 mr-20"
        >
          <div className="flex items-center mr-5">
            <p className="font-medium whitespace-nowrap mr-2">I can teach</p>
            <input
              type="text"
              placeholder="e.g databricks"
              name="teachSkill"
              value={formData.teachSkill}
              onChange={handleChange}
              className="border-1 w-32 bg-white pl-2 py-1 text-black rounded"
            />
          </div>
          <div className="flex items-center mr-5">
            <p className="font-medium whitespace-nowrap mr-2">I want to learn</p>
            <input
              type="text"
              placeholder="e.g css"
              name="learnSkill"
              value={formData.learnSkill}
              onChange={handleChange}
              className="border-1 w-32 bg-white pl-2 py-1 text-black rounded"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded mr-2"
          >
            Filter
          </button>
          <button
            type="button"
            onClick={handleClearFilters}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
          >
            Clear
          </button>
        </form>
      </div>

      {/* Results Grid */}
      <div className="p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.length > 0 ? (
          skills.map((item) => (
            <div
              key={item.swapskills.swapSkill_id}
              className="bg-white shadow-lg rounded-xl p-6"
            >
              <form
                onSubmit={(e) =>
                  user && handleSubmit(e, item.swapskills.swapSkill_id, user.user_id)
                }
              >
                <h3 className="text-xl font-bold text-gray-800">
                  {item.swapskills.title}
                </h3>
                <p className="text-gray-600">{item.swapskills.description}</p>
                <p className="mt-2">
                  <span className="font-semibold text-green-600">Teaches:</span>{" "}
                  {item.swapskills.teachSkill}
                </p>
                <p>
                  <span className="font-semibold text-blue-600">
                    Wants to learn:
                  </span>{" "}
                  {item.swapskills.learnSkill}
                </p>
                <p className="mt-2 text-sm text-gray-500">
                  Posted by {item.user?.name ?? "Unknown"} (
                  {item.user?.education ?? "N/A"})
                </p>
                <button
                  type="submit"
                  className="border border-green-400 bg-green-200 mt-2 py-1 px-3 rounded-md hover:bg-green-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!user}
                >
                  {user ? "Match" : "Login to Match"}
                </button>
              </form>
            </div>
          ))
        ) : (
          <div className="col-span-full flex justify-center">
            <p className="text-center text-white text-lg">No skills found</p>
          </div>
        )}
      </div>
    </div>
  );
}