import React, { useState } from "react";
import DialogueBoxModal from "./DialogueBoxModal";
import Login from "./Login";
import Register from "./Register";

import { Button } from "@/components/ui/button";

const Navbar = ({ setEmail }) => {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <>
      {/* Navbar */}
      <div className="w-full border-b bg-background">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          
          {/* Logo / Title */}
          <h1 className="text-2xl font-semibold tracking-tight">
            Practice Portal
          </h1>

          {/* Actions */}
          <div className="flex items-center gap-4">
            
            {/* Sign In */}
            <Button
              variant="outline"
              size="lg"
              className="px-6"
              onClick={() => setActiveModal("login")}
            >
              Sign In
            </Button>

            {/* Register */}
            <Button
              size="lg"
              className="px-6"
              onClick={() => setActiveModal("register")}
            >
              Register
            </Button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {activeModal && (
        <DialogueBoxModal onClose={() => setActiveModal(null)}>
          {activeModal === "login" && <Login setEmail={setEmail} />}
          {activeModal === "register" && (
            <Register setEmail={setEmail} />
          )}
        </DialogueBoxModal>
      )}
    </>
  );
};

export default Navbar;