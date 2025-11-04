// components/ExpenseManagement.jsx
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { 
  Plus, 
  Trash2, 
  Edit, 
  CalendarIcon, 
  DollarSign, 
  Receipt,
  Building,
  Utensils,
  Car,
  Mountain,
  ShoppingBag,
  MoreHorizontal,
  Filter,
  Download,
  TrendingUp
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "../lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { toast } from "sonner";
import api from "./utils/axiosInstance";

export default function ExpenseManagement({ expenses, itineraryId, onUpdate }) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [newExpense, setNewExpense] = useState({
    category: "other",
    description: "",
    amount: "",
    currency: "USD",
    date: new Date(),
    paidBy: "",
    splitBetween: []
  });

  // Expense categories with icons
  const expenseCategories = [
    { value: "accommodation", label: "Accommodation", icon: Building, color: "text-blue-600" },
    { value: "food", label: "Food & Dining", icon: Utensils, color: "text-green-600" },
    { value: "transport", label: "Transportation", icon: Car, color: "text-orange-600" },
    { value: "activities", label: "Activities", icon: Mountain, color: "text-purple-600" },
    { value: "shopping", label: "Shopping", icon: ShoppingBag, color: "text-pink-600" },
    { value: "other", label: "Other", icon: Receipt, color: "text-gray-600" }
  ];

  const getCategoryIcon = (category) => {
    const cat = expenseCategories.find(c => c.value === category);
    return cat ? cat.icon : Receipt;
  };

  const getCategoryColor = (category) => {
    const cat = expenseCategories.find(c => c.value === category);
    return cat ? cat.color : "text-gray-600";
  };

  // Filter and sort expenses
  const filteredExpenses = expenses
    .filter(expense => filterCategory === "all" || expense.category === filterCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case "amount":
          return b.amount - a.amount;
        case "category":
          return a.category.localeCompare(b.category);
        case "date":
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

  // Calculate totals
  const totals = {
    all: expenses.reduce((sum, exp) => sum + exp.amount, 0),
    byCategory: expenseCategories.reduce((acc, cat) => {
      acc[cat.value] = expenses
        .filter(exp => exp.category === cat.value)
        .reduce((sum, exp) => sum + exp.amount, 0);
      return acc;
    }, {})
  };

  const addExpense = async () => {
    try {
      await api.post(`/itineraries/${itineraryId}/expenses`, {
        ...newExpense,
        amount: parseFloat(newExpense.amount)
      });
      onUpdate();
      setNewExpense({
        category: "other",
        description: "",
        amount: "",
        currency: "USD",
        date: new Date(),
        paidBy: "",
        splitBetween: []
      });
      setIsAdding(false);
      toast.success("Expense added successfully");
    } catch (error) {
      console.error('Error adding expense:', error);
      toast.error("Failed to add expense");
    }
  };

  const updateExpense = async (expenseId, updates) => {
    try {
      await api.put(`/itineraries/${itineraryId}/expenses/${expenseId}`, updates);
      onUpdate();
      setEditingExpense(null);
      toast.success("Expense updated successfully");
    } catch (error) {
      console.error('Error updating expense:', error);
      toast.error("Failed to update expense");
    }
  };

  const deleteExpense = async (expenseId) => {
    if (!confirm("Are you sure you want to delete this expense?")) return;

    try {
      await api.delete(`/itineraries/${itineraryId}/expenses/${expenseId}`);
      onUpdate();
      toast.success("Expense deleted successfully");
    } catch (error) {
      console.error('Error deleting expense:', error);
      toast.error("Failed to delete expense");
    }
  };

  const startEditing = (expense) => {
    setEditingExpense(expense._id);
    setNewExpense({
      category: expense.category,
      description: expense.description,
      amount: expense.amount.toString(),
      currency: expense.currency || "USD",
      date: new Date(expense.date),
      paidBy: expense.paidBy || "",
      splitBetween: expense.splitBetween || []
    });
    setIsAdding(true);
  };

  const cancelEditing = () => {
    setEditingExpense(null);
    setIsAdding(false);
    setNewExpense({
      category: "other",
      description: "",
      amount: "",
      currency: "USD",
      date: new Date(),
      paidBy: "",
      splitBetween: []
    });
  };

  const exportExpenses = () => {
    const csvContent = [
      ["Date", "Category", "Description", "Amount", "Currency", "Paid By"],
      ...filteredExpenses.map(expense => [
        format(new Date(expense.date), 'yyyy-MM-dd'),
        expense.category,
        expense.description,
        expense.amount,
        expense.currency,
        expense.paidBy || "N/A"
      ])
    ].map(row => row.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `expenses-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Expenses exported successfully");
  };

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Spent</p>
                <p className="text-2xl font-bold">${totals.all.toLocaleString()}</p>
              </div>
              <div className="p-2 bg-primary/10 rounded-lg">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        {expenseCategories.slice(0, 3).map(category => (
          <Card key={category.value}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{category.label}</p>
                  <p className="text-lg font-bold">${totals.byCategory[category.value]?.toLocaleString() || 0}</p>
                </div>
                <div className={`p-2 bg-${category.color.replace('text-', '')}/10 rounded-lg`}>
                  <category.icon className={`h-5 w-5 ${category.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-wrap gap-2">
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {expenseCategories.map(category => (
                <SelectItem key={category.value} value={category.value}>
                  <div className="flex items-center gap-2">
                    <category.icon className="h-4 w-4" />
                    {category.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Date</SelectItem>
              <SelectItem value="amount">Amount</SelectItem>
              <SelectItem value="category">Category</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={exportExpenses}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setIsAdding(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Expense
          </Button>
        </div>
      </div>

      {/* Add/Edit Expense Form */}
      {(isAdding || editingExpense) && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingExpense ? "Edit Expense" : "Add New Expense"}
            </CardTitle>
            <CardDescription>
              Track your spending to stay on budget
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select 
                  value={newExpense.category} 
                  onValueChange={(value) => setNewExpense({...newExpense, category: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {expenseCategories.map(category => (
                      <SelectItem key={category.value} value={category.value}>
                        <div className="flex items-center gap-2">
                          <category.icon className="h-4 w-4" />
                          {category.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Amount</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={newExpense.amount}
                    onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !newExpense.date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {newExpense.date ? format(newExpense.date, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={newExpense.date}
                      onSelect={(date) => setNewExpense({...newExpense, date})}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>Currency</Label>
                <Select 
                  value={newExpense.currency} 
                  onValueChange={(value) => setNewExpense({...newExpense, currency: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                    <SelectItem value="GBP">GBP (£)</SelectItem>
                    <SelectItem value="JPY">JPY (¥)</SelectItem>
                    <SelectItem value="CAD">CAD ($)</SelectItem>
                    <SelectItem value="AUD">AUD ($)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Input
                placeholder="What was this expense for?"
                value={newExpense.description}
                onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <Label>Paid By (Optional)</Label>
              <Input
                placeholder="Who paid for this?"
                value={newExpense.paidBy}
                onChange={(e) => setNewExpense({...newExpense, paidBy: e.target.value})}
              />
            </div>

            <div className="flex gap-2">
              <Button 
                onClick={editingExpense ? () => updateExpense(editingExpense, newExpense) : addExpense}
                disabled={!newExpense.description || !newExpense.amount}
              >
                {editingExpense ? "Update Expense" : "Add Expense"}
              </Button>
              <Button variant="outline" onClick={cancelEditing}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Expenses List */}
      {filteredExpenses.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Receipt className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h4 className="font-semibold mb-2">
              {expenses.length === 0 ? "No expenses yet" : "No matching expenses"}
            </h4>
            <p className="text-muted-foreground mb-4">
              {expenses.length === 0 
                ? "Start tracking your expenses to see them here." 
                : "Try changing your filters to see more results."
              }
            </p>
            {expenses.length === 0 && (
              <Button onClick={() => setIsAdding(true)}>
                <Plus className="h-4 w-4 mr-2" /> Add First Expense
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredExpenses.map((expense) => {
            const CategoryIcon = getCategoryIcon(expense.category);
            const categoryColor = getCategoryColor(expense.category);
            
            return (
              <Card key={expense._id} className="hover:shadow-sm transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`p-2 rounded-lg bg-${categoryColor.replace('text-', '')}/10 mt-1`}>
                        <CategoryIcon className={`h-5 w-5 ${categoryColor}`} />
                      </div>
                      
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{expense.description}</h4>
                          <Badge variant="outline" className="capitalize">
                            {expense.category}
                          </Badge>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <CalendarIcon className="h-3 w-3" />
                            {format(new Date(expense.date), 'MMM dd, yyyy')}
                          </span>
                          {expense.paidBy && (
                            <span>Paid by: {expense.paidBy}</span>
                          )}
                          <span>{expense.currency}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-lg font-bold">${expense.amount.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">{expense.currency}</p>
                      </div>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => startEditing(expense)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            onClick={() => deleteExpense(expense._id)}
                            className="text-destructive"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Category Breakdown */}
      {expenses.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Spending by Category</CardTitle>
            <CardDescription>
              See where your money is going
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {expenseCategories
                .filter(cat => totals.byCategory[cat.value] > 0)
                .map(category => {
                  const percentage = (totals.byCategory[category.value] / totals.all) * 100;
                  const CategoryIcon = category.icon;
                  
                  return (
                    <div key={category.value} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CategoryIcon className={`h-4 w-4 ${category.color}`} />
                          <span className="font-medium capitalize">{category.label}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-semibold">${totals.byCategory[category.value].toLocaleString()}</span>
                          <span className="text-sm text-muted-foreground ml-2">
                            ({percentage.toFixed(1)}%)
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${category.color.replace('text-', 'bg-')}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}