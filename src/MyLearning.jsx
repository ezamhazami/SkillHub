import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import ChatBox from "./ChatBox";


export default function MyLearning() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    teachSkill: "",
    learnSkill: "",
  });

  // ✅ Get current user from localStorage
     const [user, setUser] = useState(null);
  
    useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
        setUser(JSON.parse(savedUser));
    }
    }, []);
    useEffect(() => {
      if (user) {
        fetchSkills();
        fetchOngoingSkill();
        fetchCompletedSkills();  // ✅ added
      }
    }, [user]);
    


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
    
      if (!user) {
        alert("⚠️ No user logged in. Please log in first.");
        return;
      }
    
      // 1️⃣ Insert new swap skill
      const { data: skillData, error: skillError } = await supabase
        .from("swapskills")
        .insert([
          {
            ...formData,
            user_id: user.user_id,
          },
        ])
        .select(); // select returns the inserted row(s)
    
      if (skillError) {
        console.error("Error adding swap skill:", skillError.message);
        return;
      }
    
      // 2️⃣ Insert a match for this swap skill
      const swapSkillId = skillData[0].swapSkill_id; // get the inserted skill id
      const { error: matchError } = await supabase.from("matches").insert([
        {
          "swapSkill_id": swapSkillId, // must match the quoted name
          usera_id: user.user_id,      // use lowercase for unquoted columns
          status: "pending",
        },
      ]);
      
    
      if (matchError) {
        console.error("Error creating match:", matchError.message);
      } else {
        setFormData({
          title: "",
          description: "",
          teachSkill: "",
          learnSkill: "",
        });
        alert("✅ Swap skill added and match created.");
      }
    };

    const[skills,setSkills]=useState([])
    
    const fetchSkills = async () =>{
      const{data,error}=await supabase.from("matches").select(
        `match_id,
        status,
        swapSkill_id,
        swapskills (
            title,
            teachSkill,
            learnSkill,
            description
        )`
      ).eq("usera_id",user.user_id).eq("status","pending")
      if(error){
        console.error(error.message)
      }else{
        setSkills(data);
      }
    }

    const[onGoingSkills,setOngoingSkills]=useState([])

    const fetchOngoingSkill = async () => {
      const { data, error } = await supabase
        .from("matches")
        .select(`
          match_id,
          status,
          swapSkill_id,
          usera:usera_id (
            user_id,
            name,
            education
          ),
          userb:userb_id (
            user_id,
            name,
            education
          ),
          swapskills:swapSkill_id (
            title,
            teachSkill,
            learnSkill,
            description
          )
        `)
        .or(`usera_id.eq.${user.user_id},userb_id.eq.${user.user_id}`)
        .eq("status", "ongoing");
    
      if (error) {
        console.log(error);
      } else {
        setOngoingSkills(data);
      }
    };
    // ✅ New state for completed skills
      const [completedSkills, setCompletedSkills] = useState([]);

      // ✅ Fetch Completed
      const fetchCompletedSkills = async () => {
        const { data, error } = await supabase
          .from("matches")
          .select(`
            match_id,
            status,
            usera:usera_id (
              user_id,
              name
            ),
            userb:userb_id (
              user_id,
              name
            ),
            swapskills:swapSkill_id (
              title,
              teachSkill,
              learnSkill,
              description
            )
          `)
          .or(`usera_id.eq.${user.user_id},userb_id.eq.${user.user_id}`)
          .eq("status", "complete");
      
        if (error) {
          console.error(error.message);
        } else {
          setCompletedSkills(data);
        }
      };
      

      // ✅ Mark match as complete
      const handleComplete = async (matchId) => {
        const { error } = await supabase
          .from("matches")
          .update({ status: "complete" })
          .eq("match_id", matchId);

        if (error) {
          console.error("Error completing match:", error.message);
        } else {
          // Refresh lists
          fetchOngoingSkill();
          fetchCompletedSkills();
        }
      };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 to-blue-400 flex-col ">
      <div>
        <h2 className="text-6xl bg-gray-800 h-30 items-center flex italic font-semibold text-white pl-20">
          My Learning
        </h2>
      </div>
      <div className="flex flex-row mt-10">
        <div className="ml-10 bg-indigo-300 rounded-xl w-80 p-6 shadow-lg h-140">
          <h3 className="border-1 rounded bg-gray-800 text-center text-white font-semibold text-xl mb-4">
            Add Swap Skills
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-3">
              {/* Title */}
              <label className="text-lg font-medium">Title</label>
              <input
                type="text"
                name="title"
                onChange={handleChange}
                value={formData.title}
                placeholder="e.g I teach java, You teach html"
                className="border  bg-indigo-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
              />

              {/* Desc */}
              <label className="text-lg font-medium">Description</label>
              <input
                type="text"
                name="description"
                onChange={handleChange}
                value={formData.description}
                placeholder="Description of your learning"
                className="border bg-indigo-100  rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
              />

              {/* Teach Skill */}
              <label className="text-lg font-medium">Teach Skill</label>
              <input
                type="text"
                name="teachSkill"
                placeholder="e.g java"
                onChange={handleChange}
                value={formData.teachSkill}
                className="border  bg-indigo-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
              />

              {/* Learn Skill */}
              <label className="text-lg font-medium">Learn Skill</label>
              <input
                type="text"
                name="learnSkill"
                onChange={handleChange}
                value={formData.learnSkill}
                placeholder="e.g html"
                className="border bg-indigo-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
              />

              {/* Submit Button */}
              <button
                type="submit"
                className="mt-4 hover:text-white bg-white text-black font-semibold py-2 rounded-lg hover:bg-gray-800 transition"
              >
                Add
              </button>
            </div>
          </form>
        </div>

        <div className="ml-5 w-170 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
          Ongoing Learning
        </h1>
        
        <div className="space-y-4">
          {onGoingSkills.map((onGoing) => (
            <div key={onGoing.match_id} className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="mb-4 flex justify-between items-center">
                <h3 className="text-lg font-medium text-gray-900">
                  {onGoing.swapskills.title}
                </h3>
                <button onClick={() => handleComplete(onGoing.match_id)} className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition">
                  Complete
                </button>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                  {onGoing.swapskills.description}
                </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
                  <span className="text-sm text-gray-700">
                    <span className="font-medium">Teaching:</span> {onGoing.swapskills.teachSkill}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="inline-block w-3 h-3 bg-blue-500 rounded-full"></span>
                  <span className="text-sm text-gray-700">
                    <span className="font-medium">Learning:</span> {onGoing.swapskills.learnSkill}
                  </span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:justify-between pt-4 border-t border-gray-200 text-sm text-gray-500">
                <div>
                  <span className="font-medium text-gray-700">You:</span>{" "}
                  {onGoing.usera?.user_id === user.user_id
                    ? onGoing.usera?.name
                    : onGoing.userb?.name}
                  {onGoing.usera?.user_id === user.user_id
                    ? onGoing.usera?.education && <span className="ml-1">({onGoing.usera.education})</span>
                    : onGoing.userb?.education && <span className="ml-1">({onGoing.userb.education})</span>}
                </div>
                <div className="mt-1 sm:mt-0">
                  <span className="font-medium text-gray-700">Partner:</span>{" "}
                  {onGoing.usera?.user_id === user.user_id
                    ? onGoing.userb?.name
                    : onGoing.usera?.name}
                  {onGoing.usera?.user_id === user.user_id
                    ? onGoing.userb?.education && <span className="ml-1">({onGoing.userb.education})</span>
                    : onGoing.usera?.education && <span className="ml-1">({onGoing.usera.education})</span>}
                </div>
              </div>
              {user && <ChatBox matchId={onGoing.match_id} user={user} />}
            </div>
          ))}
        </div>
      </div>
      <div className="ml-5 bg-transparent w-95">
          <h1 className="text-center pt-5 font-semibold text-xl pb-5 bg-white rounded-xl">
            Completed
          </h1>
          <div className="flex flex-col pt-6 items-center">
  <ul className="w-full max-w-2xl space-y-6">
    {completedSkills.map((completed) => (
      <li
        key={completed.match_id}
        className="bg-gray-800 rounded-2xl px-6 py-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
      >
        {/* Header with title and participants */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-xl font-bold text-white italic underline">
                    {completed.swapskills.title}
                  </h3>
                  <div className="mt-2 sm:mt-0 text-sm text-white">
                    <span className="font-semibold text-white">{completed.usera?.name}</span>{" "}
                    <span className="text-white">&amp;</span>{" "}
                    <span className="font-semibold text-white">{completed.userb?.name}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white mt-3 leading-relaxed">
                  {completed.swapskills.description}
                </p>

                {/* Teach & Learn section */}
                <div className="flex flex-col sm:flex-row sm:space-x-10 mt-4">
                  <p className="text-indigo-400 font-medium">
                    Teach:{" "}
                    <span className="font-semibold">
                      {completed.swapskills.teachSkill}
                    </span>
                  </p>
                  <p className="text-green-400 font-medium">
                    Learn:{" "}
                    <span className="font-semibold">
                      {completed.swapskills.learnSkill}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        </div>

        <div className="ml-5 bg-transparent w-95 ">
          <h1 className="text-center pt-5 font-semibold text-xl  pb-5 bg-white rounded-xl " >Pending Learning </h1>
          <div className="flex flex-col pt-5 items-center">
          <ul className="space-y-4 p-2">
                    {skills.map((skill) => (
                      <li
                        key={skill.match_id}
                        className="bg-gray-800 rounded-2xl px-10 py-5 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
                      >
                        {/* Title */}
                        <h3 className="text-xl  font-bold text-white italic underline">
                          {skill.swapskills.title}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-600 mt-2 text-white">
                          {skill.swapskills.description}
                        </p>

                        {/* Teach & Learn */}
                        <div className="flex flex-col sm:flex-row sm:space-x-6 mt-3">
                          <p className="text-indigo-400 font-medium">
                            Teach: <span className="font-semibold">{skill.swapskills.teachSkill}</span>
                          </p>
                          <p className="text-green-400 font-medium">
                            Learn: <span className="font-semibold">{skill.swapskills.learnSkill}</span>
                          </p>
                        </div>
                      </li>
                    ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

