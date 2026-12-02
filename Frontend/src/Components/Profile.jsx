import {
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  Button,
  Text,
  Divider,
  useToast,
  Input,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LOGOUT_SUCCESS } from "../Redux/Login_Signup/actionType";
import { useNavigate } from "react-router-dom";
import { MdLocalFireDepartment } from "react-icons/md";
import api from "../utils/api";

export default function Profile() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  let navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast({ position: "top" });
  const btnRef = React.useRef();
  const token = useSelector((store) => store.auth.token);
  const storedUser = useSelector((store) => store.auth.user);

  const [user, setUser] = useState(storedUser);
  const [showSettings, setShowSettings] = useState(false);
  const [profileForm, setProfileForm] = useState({ username: "", address: "", mob: "" });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "" });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    if (!isOpen || !token) return;
    api
      .get("/user/me", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setUser(res.data.user);
        setProfileForm({
          username: res.data.user.username || "",
          address: res.data.user.address || "",
          mob: res.data.user.mob || "",
        });
      })
      .catch(() => {});
  }, [isOpen, token]);

  function handleSaveProfile() {
    setSavingProfile(true);
    api
      .patch("/user/me", profileForm, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setUser(res.data.user);
        toast({ title: "Profile updated.", status: "success", duration: 3000 });
      })
      .catch((err) => {
        toast({
          title: err.response?.data?.message || "Failed to update profile.",
          status: "error",
          duration: 3000,
        });
      })
      .finally(() => setSavingProfile(false));
  }

  function handleChangePassword() {
    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      toast({ title: "Fill in both password fields.", status: "warning", duration: 3000 });
      return;
    }
    setSavingPassword(true);
    api
      .patch("/user/password", passwordForm, { headers: { Authorization: `Bearer ${token}` } })
      .then(() => {
        toast({ title: "Password changed.", status: "success", duration: 3000 });
        setPasswordForm({ currentPassword: "", newPassword: "" });
      })
      .catch((err) => {
        toast({
          title: err.response?.data?.message || "Failed to change password.",
          status: "error",
          duration: 3000,
        });
      })
      .finally(() => setSavingPassword(false));
  }

  function handleLogout() {
    dispatch({ type: LOGOUT_SUCCESS });
    onClose();
    navigate("/");
  }

  function handleRemoveBookmark(bookmarkId) {
    api
      .delete(`/user/bookmarks/${bookmarkId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser((prev) => ({ ...prev, bookmarks: res.data.bookmarks }));
        toast({ title: "Bookmark removed.", status: "success", duration: 3000 });
      })
      .catch(() => {
        toast({ title: "Failed to remove bookmark.", status: "error", duration: 3000 });
      });
  }

  function handleRemoveNote(noteId) {
    api
      .delete(`/user/notes/${noteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser((prev) => ({ ...prev, notes: res.data.notes }));
        toast({ title: "Note removed.", status: "success", duration: 3000 });
      })
      .catch(() => {
        toast({ title: "Failed to remove note.", status: "error", duration: 3000 });
      });
  }

  return (
    <>
      <Button ref={btnRef} colorScheme="orange" onClick={onOpen}>
        Profile
      </Button>
      <Drawer
        isOpen={isOpen}
        placement="right"
        onClose={onClose}
        finalFocusRef={btnRef}
      >
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>Profile</DrawerHeader>

          <DrawerBody>
            <div>
              <Text fontWeight="bold">{user?.username || "—"}</Text>
              <Text color="gray.600">{user?.email || "—"}</Text>
              {user?.role === "admin" && (
                <Text color="orange.500" fontWeight="bold" mt={1}>
                  Admin
                </Text>
              )}
              {user?.currentStreak > 0 && (
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "8px" }}>
                  <MdLocalFireDepartment color="#ff6b35" size={20} />
                  <Text fontSize="sm" fontWeight="600">
                    {user.currentStreak}-day streak (best: {user.longestStreak})
                  </Text>
                </div>
              )}
              <Button
                size="xs"
                variant="link"
                colorScheme="blue"
                mt={2}
                onClick={() => setShowSettings((s) => !s)}
              >
                {showSettings ? "Hide account settings" : "Account settings"}
              </Button>
            </div>

            {showSettings && (
              <div
                style={{
                  border: "1px solid var(--color-border, #e6eaf3)",
                  borderRadius: "10px",
                  padding: "12px",
                  marginTop: "10px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                <Text fontWeight="bold" fontSize="sm">
                  Edit profile
                </Text>
                <FormControl size="sm">
                  <FormLabel fontSize="xs" mb={1}>
                    Username
                  </FormLabel>
                  <Input
                    size="sm"
                    value={profileForm.username}
                    onChange={(e) => setProfileForm((f) => ({ ...f, username: e.target.value }))}
                  />
                </FormControl>
                <FormControl size="sm">
                  <FormLabel fontSize="xs" mb={1}>
                    Address
                  </FormLabel>
                  <Input
                    size="sm"
                    value={profileForm.address}
                    onChange={(e) => setProfileForm((f) => ({ ...f, address: e.target.value }))}
                  />
                </FormControl>
                <FormControl size="sm">
                  <FormLabel fontSize="xs" mb={1}>
                    Mobile
                  </FormLabel>
                  <Input
                    size="sm"
                    value={profileForm.mob}
                    onChange={(e) => setProfileForm((f) => ({ ...f, mob: e.target.value }))}
                  />
                </FormControl>
                <Button size="sm" colorScheme="blue" isLoading={savingProfile} onClick={handleSaveProfile}>
                  Save profile
                </Button>

                <Divider my={1} />

                <Text fontWeight="bold" fontSize="sm">
                  Change password
                </Text>
                <FormControl size="sm">
                  <FormLabel fontSize="xs" mb={1}>
                    Current password
                  </FormLabel>
                  <Input
                    size="sm"
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm((f) => ({ ...f, currentPassword: e.target.value }))
                    }
                  />
                </FormControl>
                <FormControl size="sm">
                  <FormLabel fontSize="xs" mb={1}>
                    New password
                  </FormLabel>
                  <Input
                    size="sm"
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm((f) => ({ ...f, newPassword: e.target.value }))
                    }
                  />
                </FormControl>
                <Button
                  size="sm"
                  colorScheme="purple"
                  isLoading={savingPassword}
                  onClick={handleChangePassword}
                >
                  Change password
                </Button>
              </div>
            )}

            <Divider my={4} />
            <Text fontWeight="bold" mb={2}>
              Bookmarked questions
            </Text>
            {!user?.bookmarks || user.bookmarks.length === 0 ? (
              <Text color="gray.500" fontSize="sm">
                No bookmarks yet. Bookmark questions from any chapter page.
              </Text>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {user.bookmarks.map((bm) => (
                  <div
                    key={bm._id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      border: "1px solid var(--color-border, #e6eaf3)",
                      borderRadius: "8px",
                      padding: "8px 10px",
                    }}
                  >
                    <Text fontSize="sm" style={{ textTransform: "capitalize" }}>
                      {bm.subject} · Question #{bm.questionId}
                    </Text>
                    <Button
                      size="xs"
                      colorScheme="red"
                      variant="outline"
                      onClick={() => handleRemoveBookmark(bm._id)}
                    >
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            )}

            <Divider my={4} />
            <Text fontWeight="bold" mb={2}>
              My notes
            </Text>
            {!user?.notes || user.notes.length === 0 ? (
              <Text color="gray.500" fontSize="sm">
                No notes yet. Add a note to any question from its chapter page.
              </Text>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {user.notes.map((note) => (
                  <div
                    key={note._id}
                    style={{
                      border: "1px solid var(--color-border, #e6eaf3)",
                      borderRadius: "8px",
                      padding: "8px 10px",
                    }}
                  >
                    <Text fontSize="xs" color="gray.500" style={{ textTransform: "capitalize" }}>
                      {note.subject} · Question #{note.questionId}
                    </Text>
                    <Text fontSize="sm" mt={1}>
                      {note.text}
                    </Text>
                    <Button
                      size="xs"
                      colorScheme="red"
                      variant="outline"
                      mt={2}
                      onClick={() => handleRemoveNote(note._id)}
                    >
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </DrawerBody>

          <DrawerFooter>
            <Button
              colorScheme="red"
              variant="outline"
              mr={3}
              onClick={handleLogout}
            >
              Logout
            </Button>
            <Button colorScheme="blue" onClick={onClose}>
              Close
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
}
