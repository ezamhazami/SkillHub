import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

export default function ChatBox({ matchId, user }) {
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");

  useEffect(() => {
    if (!matchId) return;

    // Fetch initial messages
    fetchMessages();

    // Real-time subscription using the new channel API
    const channel = supabase
      .channel(`public:messages:match_id=eq.${matchId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `match_id=eq.${matchId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new]);
        }
      )
      .subscribe();

    // Cleanup subscription on unmount
    return () => {
      supabase.removeChannel(channel);
    };
  }, [matchId]);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("match_id", matchId)
      .order("created_at", { ascending: true });

    if (!error) setMessages(data);
  };

  const handleSend = async () => {
    if (!newMsg.trim()) return;

    await supabase.from("messages").insert([
      {
        match_id: matchId,
        sender_id: user.user_id,
        receiver_id: null, // optional
        message_text: newMsg,
      },
    ]);

    setNewMsg("");
  };

  return (
    <div className="bg-gray-100 p-4 rounded-lg h-80 overflow-y-auto flex flex-col">
      <div className="flex-1 space-y-2">
        {messages.map((msg) => (
          <div
            key={msg.message_id}
            className={`p-2 rounded-lg max-w-xs ${
              msg.sender_id === user.user_id
                ? "bg-blue-500 text-white ml-auto"
                : "bg-gray-300 text-black mr-auto"
            }`}
          >
            <p className="font-semibold">
              {msg.sender_id === user.user_id ? "You" : "Partner"}
            </p>
            <p>{msg.message_text}</p>
          </div>
        ))}
      </div>
      <div className="flex mt-2">
        <input
          type="text"
          className="flex-1 border rounded-lg px-3 py-2"
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          placeholder="Type a message..."
        />
        <button
          onClick={handleSend}
          className="ml-2 bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
}
