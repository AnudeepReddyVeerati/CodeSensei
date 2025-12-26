import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CollapsiblePanel({ title, children }) {

  const [open, setOpen] = useState(false);

  return (
    <div className="panel">

      <div className="panel-header" onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <span>{open ? "▲" : "▼"}</span>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="panel-body"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
