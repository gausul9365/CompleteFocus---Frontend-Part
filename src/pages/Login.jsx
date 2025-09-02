import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cx, card, btn } from "../utils/styles";

export default function Login({ onLogin, onRegister }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("EMPLOYEE");

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden text-white bg-black">
      {/* animated floating background */}
      <motion.div
        className="absolute w-[600px] h-[600px] bg-gradient-to-r from-indigo-500/30 to-pink-500/30 rounded-full blur-3xl"
        animate={{ y: [0, 30, 0], x: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] bg-gradient-to-r from-emerald-400/30 to-cyan-400/30 rounded-full blur-3xl"
        animate={{ y: [0, -40, 0], x: [0, 40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* card with flip animation */}
      <motion.div
        key={mode}
        initial={{ rotateY: 90, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        exit={{ rotateY: -90, opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className={cx(
          card,
          "relative w-full max-w-4xl p-10 grid md:grid-cols-2 gap-8 rounded-2xl shadow-[0_0_30px_rgba(0,0,0,0.6)] backdrop-blur-xl border border-white/10"
        )}
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,.08), rgba(255,255,255,.02))",
        }}
      >
        {/* left side */}
        <div>
          <motion.h1
            className="text-5xl font-extrabold text-yellow-400 mb-4 drop-shadow-lg"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            CompleteFocus
          </motion.h1>
          <p className="opacity-90 mb-6 text-lg leading-relaxed">
            {mode === "login"
              ? "Sign in and take control of your day. Track tasks, set goals, and receive reports."
              : "Create your account to unlock task tracking, team collaboration, and smart reporting."}
          </p>
          <ul className="space-y-3 text-base opacity-90">
            <li className="flex items-center gap-3">
              {" "}
              <span>Track tasks with timers</span>
            </li>
            <li className="flex items-center gap-3">
              {" "}
              <span>Set & close goals</span>
            </li>
            <li className="flex items-center gap-3">
              {" "}
              <span>Get weekly analytics + email reports</span>
            </li>
          </ul>
        </div>

        {/* right side */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {mode === "register" && (
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30 transition-all duration-300"
              />
            )}

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition-all duration-300"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition-all duration-300"
            />

            {mode === "register" && (
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/30 transition-all duration-300"
              >
                <option value="EMPLOYEE">👤 EMPLOYEE</option>
                <option value="TEAM_LEAD">👨‍💼 TEAM_LEAD</option>
              </select>
            )}

            <div className="flex gap-3 mt-6">
              {mode === "login" ? (
                <>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => onLogin(email, password)}
                    className={cx(
                      btn,
                      "flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/30"
                    )}
                  >
                    Login
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setMode("register")}
                    className={cx(
                      btn,
                      "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/30"
                    )}
                  >
                    Register
                  </motion.button>
                </>
              ) : (
                <>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => onRegister(name, email, role, password)}
                    className={cx(
                      btn,
                      "flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/30"
                    )}
                  >
                    Create account
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setMode("login")}
                    className={cx(
                      btn,
                      "bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-400 hover:to-pink-500 text-white font-semibold rounded-xl shadow-lg shadow-pink-600/30"
                    )}
                  >
                    ← Back to login
                  </motion.button>
                </>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

// import React, { useState } from "react";
// import { cx, card, btn } from "../utils/styles";

// export default function Login({ onLogin, onRegister }) {
//   const [mode, setMode] = useState('login');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [name, setName] = useState('');
//   const [role, setRole] = useState('EMPLOYEE');

//   return (
//     <div className="min-h-screen text-white grid place-items-center bg-[radial-gradient(1200px_600px_at_10%_-10%,rgba(99,102,241,.4),transparent),radial-gradient(1200px_600px_at_110%_10%,rgba(236,72,153,.3),transparent)]">
//       <div className={cx(card, "w-full max-w-4xl p-8 grid md:grid-cols-2 gap-8")}
//         style={{ backgroundImage: "linear-gradient(135deg, rgba(255,255,255,.08), rgba(255,255,255,.03))" }}
//       >
//         <div>
//           <h1 className="text-4xl font-black text-yellow-500 mb-4">CompleteFocus</h1>
//           <p className="opacity-90 mb-6 text-lg">Sign in and take control of your day. Track tasks, set goals, and receive reports.</p>
//           <ul className="space-y-3 text-base opacity-90">
//             <li className="flex items-center gap-3">✨ <span>Track tasks with timers</span></li>
//             <li className="flex items-center gap-3">✨ <span>Set & close goals</span></li>
//             <li className="flex items-center gap-3">✨ <span>Get weekly analytics + email reports</span></li>
//           </ul>
//         </div>
//         <div>
//           {mode === 'register' && (
//             <div className="space-y-3">
//               <input
//                 value={name}
//                 onChange={e => setName(e.target.value)}
//                 placeholder="Full name"
//                 className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300"
//               />
//             </div>
//           )}
//           <div className="mt-3 space-y-3">
//             <input
//               value={email}
//               onChange={e => setEmail(e.target.value)}
//               placeholder="Email"
//               className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300"
//             />
//             <input
//               type="password"
//               value={password}
//               onChange={e => setPassword(e.target.value)}
//               placeholder="Password"
//               className="w-full p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300"
//             />
//             {mode === 'register' && (
//               <div className="flex gap-3">
//                 <select
//                   value={role}
//                   onChange={e => setRole(e.target.value)}
//                   className="p-3 rounded-xl bg-black/30 border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all duration-300"
//                 >
//                   <option value="EMPLOYEE">👤 EMPLOYEE</option>
//                   <option value="TEAM_LEAD">👨‍💼 TEAM_LEAD</option>
//                 </select>
//               </div>
//             )}
//             <div className="flex gap-3 mt-4">
//               {mode === 'login' ? (
//                 <>
//                   <button onClick={() => onLogin(email, password)} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold flex-1")}>
//                     🔑 Login
//                   </button>
//                   <button onClick={() => setMode('register')} className={cx(btn, "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold")}>
//                     📝 Register
//                   </button>
//                 </>
//               ) : (
//                 <>
//                   <button onClick={() => onRegister(name, email, role, password)} className={cx(btn, "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold flex-1")}>
//                     ✨ Create account
//                   </button>
//                   <button onClick={() => setMode('login')} className={cx(btn, "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white font-semibold")}>
//                     ← Back to login
//                   </button>
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
