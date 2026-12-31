import { useState, useEffect } from "react";
import { Link2, Eye, EyeOff, Plus, Edit2, Trash2, ExternalLink } from "lucide-react";
import {
  getNavLinks,
  createNavLink,
  updateNavLink,
  deleteNavLink,
  reorderNavLinks,
} from "../api";
import {
  PageHeader,
  Table,
  Thead,
  Th,
  Td,
  Tr,
  Badge,
  Toast,
  Btn as Button,
  Modal,
  Input,
  Select,
} from "../components/ui";

const NavLinkManagement = () => {
  const [navLinks, setNavLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingLink, setEditingLink] = useState(null);
  const [formData, setFormData] = useState({
    label: "",
    url: "",
    order: 0,
    isActive: true,
    openInNewTab: false,
    category: "main",
    icon: "",
  });

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchNavLinks = async () => {
    try {
      setLoading(true);
      const data = await getNavLinks();
      setNavLinks(data.navLinks || data || []);
    } catch (error) {
      showToast("error", "Failed to fetch nav links");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNavLinks();
  }, []);

  const handleToggle = async (link) => {
    try {
      await updateNavLink(link._id, { isActive: !link.isActive });
      showToast(
        "success",
        `"${link.label}" is now ${!link.isActive ? "visible" : "hidden"} on the public navbar`
      );
      fetchNavLinks();
    } catch (error) {
      showToast("error", "Failed to update link visibility");
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this nav link?")) return;
    try {
      await deleteNavLink(id);
      showToast("success", "Nav link deleted successfully");
      fetchNavLinks();
    } catch (error) {
      showToast("error", "Failed to delete nav link");
      console.error(error);
    }
  };

  const handleEdit = (link) => {
    setEditingLink(link);
    setFormData({
      label: link.label,
      url: link.url,
      order: link.order,
      isActive: link.isActive,
      openInNewTab: link.openInNewTab,
      category: link.category,
      icon: link.icon || "",
    });
    setModalOpen(true);
  };

  const handleCreate = () => {
    setEditingLink(null);
    setFormData({
      label: "",
      url: "",
      order: navLinks.length,
      isActive: true,
      openInNewTab: false,
      category: "main",
      icon: "",
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingLink) {
        await updateNavLink(editingLink._id, formData);
        showToast("success", "Nav link updated successfully");
      } else {
        await createNavLink(formData);
        showToast("success", "Nav link created successfully");
      }
      setModalOpen(false);
      fetchNavLinks();
    } catch (error) {
      showToast("error", editingLink ? "Failed to update nav link" : "Failed to create nav link");
      console.error(error);
    }
  };

  const handleReorder = async (newOrder) => {
    try {
      await reorderNavLinks(newOrder);
      showToast("success", "Nav links reordered successfully");
      fetchNavLinks();
    } catch (error) {
      showToast("error", "Failed to reorder nav links");
      console.error(error);
    }
  };

  const visibleCount = navLinks.filter((link) => link.isActive).length;

  if (loading) {
    return (
      <div className="space-y-5">
        <PageHeader title="NavLink Management" subtitle="Loading..." />
        <div className="flex items-center justify-center py-12">
          <div className="text-slate-500">Loading nav links...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="NavLink Management"
        subtitle={`Control which links appear in the public site navbar — ${visibleCount} of ${navLinks.length} visible`}
        action={
          <Button onClick={handleCreate} variant="primary">
            <Plus className="w-4 h-4 mr-2" />
            Add New Link
          </Button>
        }
      />

      <Table>
        <Thead>
          <tr>
            <Th>Link</Th>
            <Th className="hidden sm:table-cell">URL</Th>
            <Th className="hidden sm:table-cell">Category</Th>
            <Th>Status</Th>
            <Th className="text-right">Actions</Th>
          </tr>
        </Thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {navLinks.map((link) => (
            <Tr key={link._id}>
              <Td>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 bg-[#447bbb]/12 dark:bg-[#447bbb]/20 text-[#2d5a9e] dark:text-[#93c5fd]">
                    <Link2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm block">
                      {link.label}
                    </span>
                    {link.openInNewTab && (
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    )}
                  </div>
                </div>
              </Td>
              <Td className="hidden sm:table-cell text-slate-500 dark:text-slate-400 text-xs">
                {link.url || "—"}
              </Td>
              <Td className="hidden sm:table-cell">
                <Badge color="blue">{link.category}</Badge>
              </Td>
              <Td>
                {link.isActive ? (
                  <Badge color="green">
                    <Eye className="w-3 h-3" />
                    Visible
                  </Badge>
                ) : (
                  <Badge color="amber">
                    <EyeOff className="w-3 h-3" />
                    Hidden
                  </Badge>
                )}
              </Td>
              <Td className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggle(link)}
                    aria-label={`${link.isActive ? "Hide" : "Show"} "${link.label}"`}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full cursor-pointer transition-colors ${
                      link.isActive
                        ? "bg-[#447bbb]"
                        : "bg-slate-300 dark:bg-slate-700"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                        link.isActive ? "translate-x-5" : "translate-x-1"
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEdit(link)}
                    className="p-1.5 text-slate-500 hover:text-[#447bbb] transition-colors"
                    aria-label={`Edit "${link.label}"`}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(link._id)}
                    className="p-1.5 text-slate-500 hover:text-red-500 transition-colors"
                    aria-label={`Delete "${link.label}"`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>

      {modalOpen && (
        <Modal onClose={() => setModalOpen(false)} title={editingLink ? "Edit Nav Link" : "Add New Nav Link"}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Label
              </label>
              <Input
                type="text"
                value={formData.label}
                onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                required
                placeholder="e.g., Home"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                URL
              </label>
              <Input
                type="text"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                required
                placeholder="e.g., / or https://example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Category
              </label>
              <Select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="main">Main</option>
                <option value="services">Services</option>
                <option value="hire">Hire Developers</option>
                <option value="technologies">Technologies</option>
                <option value="footer">Footer</option>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Order
              </label>
              <Input
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Icon (optional)
              </label>
              <Input
                type="text"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                placeholder="e.g., Home"
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-4 h-4 rounded border-slate-300 text-[#447bbb] focus:ring-[#447bbb]"
                />
                <span className="text-sm text-slate-700 dark:text-slate-300">Active</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.openInNewTab}
                  onChange={(e) => setFormData({ ...formData, openInNewTab: e.target.checked })}
                  className="w-4 h-4 rounded border-slate-300 text-[#447bbb] focus:ring-[#447bbb]"
                />
                <span className="text-sm text-slate-700 dark:text-slate-300">Open in new tab</span>
              </label>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                {editingLink ? "Update" : "Create"}
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default NavLinkManagement;
