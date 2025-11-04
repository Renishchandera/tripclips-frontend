// components/PackingList.jsx
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Plus, Trash2, Luggage } from "lucide-react";
import { Progress } from "./ui/progress";
import api from "./utils/axiosInstance";
import { toast } from "sonner";

export default function PackingList({ packingList, itineraryId, onUpdate }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState({
    item: "",
    category: "clothing",
    quantity: 1
  });

  const categories = [
    "Clothing", "Electronics", "Toiletries", "Documents", 
    "Medications", "Entertainment", "Other"
  ];

  const addItem = async () => {
    try {
      const response = await api.post(
        `/itineraries/${itineraryId}/packing`,
        newItem
      );
      onUpdate();
      setNewItem({ item: "", category: "clothing", quantity: 1 });
      setIsAdding(false);
      toast.success("Item added to packing list");
    } catch (error) {
      console.error('Error adding packing item:', error);
      toast.error("Failed to add item");
    }
  };

  const togglePacked = async (itemId, isPacked) => {
    try {
      await api.put(
        `/itineraries/${itineraryId}/packing/${itemId}`,
        { isPacked: !isPacked }
      );
      onUpdate();
    } catch (error) {
      console.error('Error updating packing item:', error);
      toast.error("Failed to update item");
    }
  };

  const deleteItem = async (itemId) => {
    if (!confirm("Are you sure you want to remove this item?")) return;
    
    try {
      await api.delete(`/itineraries/${itineraryId}/packing/${itemId}`);
      onUpdate();
      toast.success("Item removed from packing list");
    } catch (error) {
      console.error('Error deleting packing item:', error);
      toast.error("Failed to remove item");
    }
  };

  const calculateProgress = () => {
    if (!packingList || packingList.length === 0) return 0;
    const packedItems = packingList.filter(item => item.isPacked).length;
    return Math.round((packedItems / packingList.length) * 100);
  };

  const progress = calculateProgress();

  const itemsByCategory = packingList.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Packing List</h3>
        <Button onClick={() => setIsAdding(!isAdding)}>
          <Plus className="h-4 w-4 mr-2" /> Add Item
        </Button>
      </div>

      {/* Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Packing Progress</span>
            <span className="text-sm text-muted-foreground">
              {packingList.filter(item => item.isPacked).length} / {packingList.length} items
            </span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="text-right mt-1">
            <span className="text-xs text-muted-foreground">{progress}% complete</span>
          </div>
        </CardContent>
      </Card>

      {isAdding && (
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Item Name</Label>
                <Input
                  placeholder="e.g., Passport, T-shirts"
                  value={newItem.item}
                  onChange={(e) => setNewItem({...newItem, item: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={newItem.category}
                  onValueChange={(value) => setNewItem({...newItem, category: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category.toLocaleLowerCase()}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Quantity</Label>
                <Input
                  type="number"
                  min="1"
                  value={newItem.quantity}
                  onChange={(e) => setNewItem({
                    ...newItem,
                    quantity: parseInt(e.target.value) || 1
                  })}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={addItem}>Add Item</Button>
              <Button variant="outline" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Packing List by Category */}
      {Object.keys(itemsByCategory).length > 0 ? (
        <div className="space-y-4">
          {Object.entries(itemsByCategory).map(([category, items]) => (
            <Card key={category}>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item._id} className="flex items-center justify-between py-2 border-b last:border-b-0">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={item.isPacked}
                          onCheckedChange={() => togglePacked(item._id, item.isPacked)}
                        />
                        <Label className={`flex-1 ${item.isPacked ? 'line-through text-muted-foreground' : ''}`}>
                          {item.item} {item.quantity > 1 && `(${item.quantity})`}
                        </Label>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteItem(item._id)}
                        className="h-8 w-8"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-8 text-center">
            <Luggage className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">No items in your packing list yet</p>
            <Button onClick={() => setIsAdding(true)}>Add Your First Item</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}