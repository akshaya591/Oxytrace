"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Users, UserPlus, Edit, Trash2, Shield } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

interface SystemUser {
  id: string
  name: string
  email: string
  role: "admin" | "staff"
  department: string
  status: "active" | "inactive"
  lastLogin: Date
}

export function UserManagement() {
  const { toast } = useToast()
  const [users, setUsers] = useState<SystemUser[]>([
    {
      id: "1",
      name: "Dr. Sarah Johnson",
      email: "admin@hospital.com",
      role: "admin",
      department: "Administration",
      status: "active",
      lastLogin: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: "2",
      name: "Nurse Mike Chen",
      email: "staff@hospital.com",
      role: "staff",
      department: "ICU",
      status: "active",
      lastLogin: new Date(Date.now() - 30 * 60 * 1000),
    },
    {
      id: "3",
      name: "Dr. Emily Rodriguez",
      email: "emily.r@hospital.com",
      role: "staff",
      department: "Emergency",
      status: "active",
      lastLogin: new Date(Date.now() - 4 * 60 * 60 * 1000),
    },
  ])

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "staff" as "admin" | "staff",
    department: "",
  })

  const [isAddUserOpen, setIsAddUserOpen] = useState(false)

  const addUser = () => {
    if (!newUser.name || !newUser.email || !newUser.department) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const user: SystemUser = {
      id: Date.now().toString(),
      ...newUser,
      status: "active",
      lastLogin: new Date(),
    }

    setUsers((prev) => [...prev, user])
    setNewUser({ name: "", email: "", role: "staff", department: "" })
    setIsAddUserOpen(false)
    toast({
      title: "User Added",
      description: `${newUser.name} has been added to the system.`,
    })
  }

  const toggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, status: user.status === "active" ? "inactive" : "active" } : user,
      ),
    )
  }

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((user) => user.id !== id))
    toast({
      title: "User Removed",
      description: "User has been removed from the system.",
    })
  }

  const getRoleBadge = (role: SystemUser["role"]) => {
    return role === "admin" ? (
      <Badge className="bg-primary text-primary-foreground">
        <Shield className="h-3 w-3 mr-1" />
        Admin
      </Badge>
    ) : (
      <Badge variant="secondary">
        {/* User icon here */}
        Staff
      </Badge>
    )
  }

  const getStatusBadge = (status: SystemUser["status"]) => {
    return status === "active" ? (
      <Badge className="bg-chart-2 text-white">Active</Badge>
    ) : (
      <Badge variant="destructive">Inactive</Badge>
    )
  }

  const formatLastLogin = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (60 * 60 * 1000))

    if (hours < 1) return "Just now"
    if (hours < 24) return `${hours}h ago`
    return date.toLocaleDateString()
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              User Management
            </CardTitle>
            <CardDescription>Manage system users and permissions</CardDescription>
          </div>
          <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <UserPlus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>Create a new user account for the oxygen monitoring system.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input
                    value={newUser.name}
                    onChange={(e) => setNewUser((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter email address"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select
                    value={newUser.role}
                    onValueChange={(value: "admin" | "staff") => setNewUser((prev) => ({ ...prev, role: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="staff">Staff</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Input
                    value={newUser.department}
                    onChange={(e) => setNewUser((prev) => ({ ...prev, department: e.target.value }))}
                    placeholder="Enter department"
                  />
                </div>
                <Button onClick={addUser} className="w-full">
                  Add User
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {users.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="font-medium">{user.name}</h4>
                  {getRoleBadge(user.role)}
                  {getStatusBadge(user.status)}
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>{user.email}</p>
                  <p>
                    {user.department} • Last login: {formatLastLogin(user.lastLogin)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => toggleUserStatus(user.id)}>
                  {user.status === "active" ? "Deactivate" : "Activate"}
                </Button>
                <Button size="sm" variant="outline">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => deleteUser(user.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
