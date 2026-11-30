import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { KEYS, load, save, clearAll } from '../services/storageService';
import { seedComplaints, seedPosts, seedPolls } from '../data/demoData';
import { createComplaint, withStatus } from '../services/complaintService';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [complaints, setComplaints] = useState(() => load(KEYS.complaints, seedComplaints));
  const [posts, setPosts] = useState(() => load(KEYS.posts, seedPosts));
  const [polls, setPolls] = useState(() => load(KEYS.polls, seedPolls));
  const [votedPolls, setVotedPolls] = useState(() => load(KEYS.votedPolls, {}));
  const [upvoted, setUpvoted] = useState(() => load(KEYS.upvoted, []));
  const [language, setLanguage] = useState(() => load(KEYS.language, 'English'));

  useEffect(() => save(KEYS.complaints, complaints), [complaints]);
  useEffect(() => save(KEYS.posts, posts), [posts]);
  useEffect(() => save(KEYS.polls, polls), [polls]);
  useEffect(() => save(KEYS.votedPolls, votedPolls), [votedPolls]);
  useEffect(() => save(KEYS.upvoted, upvoted), [upvoted]);
  useEffect(() => save(KEYS.language, language), [language]);

  const addComplaint = useCallback((data) => {
    const complaint = createComplaint(data);
    setComplaints((prev) => [complaint, ...prev]);
    return complaint;
  }, []);

  const updateStatus = useCallback((id, status) => {
    setComplaints((prev) => prev.map((c) => (c.id === id ? withStatus(c, status) : c)));
  }, []);

  const toggleUpvote = useCallback((id) => {
    const has = upvoted.includes(id);
    setUpvoted((prev) => (has ? prev.filter((x) => x !== id) : [...prev, id]));
    setComplaints((prev) => prev.map((c) => (c.id === id ? { ...c, upvotes: c.upvotes + (has ? -1 : 1) } : c)));
  }, [upvoted]);

  const addPost = useCallback((post) => {
    setPosts((prev) => [
      { id: `p${Date.now()}`, upvotes: 1, replies: [], createdAt: new Date().toISOString(), ...post },
      ...prev,
    ]);
  }, []);

  const upvotePost = useCallback((id) => {
    const key = `post-${id}`;
    const has = upvoted.includes(key);
    setUpvoted((prev) => (has ? prev.filter((x) => x !== key) : [...prev, key]));
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, upvotes: p.upvotes + (has ? -1 : 1) } : p)));
  }, [upvoted]);

  const addReply = useCallback((postId, text) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, replies: [...p.replies, { author: 'You', text, at: new Date().toISOString() }] }
          : p
      )
    );
  }, []);

  const votePoll = useCallback((pollId, optionId) => {
    if (votedPolls[pollId]) return;
    setPolls((prev) =>
      prev.map((p) =>
        p.id === pollId
          ? { ...p, options: p.options.map((o) => (o.id === optionId ? { ...o, votes: o.votes + 1 } : o)) }
          : p
      )
    );
    setVotedPolls((prev) => ({ ...prev, [pollId]: optionId }));
  }, [votedPolls]);

  const resetDemo = useCallback(() => {
    clearAll();
    setComplaints(seedComplaints());
    setPosts(seedPosts());
    setPolls(seedPolls());
    setVotedPolls({});
    setUpvoted([]);
    setLanguage('English');
  }, []);

  const value = useMemo(
    () => ({
      complaints, posts, polls, votedPolls, upvoted, language, setLanguage,
      addComplaint, updateStatus, toggleUpvote, addPost, upvotePost, addReply, votePoll, resetDemo,
    }),
    [complaints, posts, polls, votedPolls, upvoted, language, addComplaint, updateStatus, toggleUpvote, addPost, upvotePost, addReply, votePoll, resetDemo]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
