import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useFleetCRUD } from '../hooks/useFleetCRUD';

const equipmentFormSchema = z.object({
  name: z.string().min(2, 'Equipment name required'),
  category: z.string().min(2, 'Category required'),
  status: z.enum(['operational', 'maintenance', 'out_of_service']),
  required: z.boolean(),
});

type EquipmentFormData = z.infer<typeof equipmentFormSchema>;

interface Equipment {
  id: string;
  name: string;
  category: string;
  status: 'operational' | 'maintenance' | 'out_of_service';
  required: boolean;
  lastInspection: string;
  nextInspection: string;
}

interface EquipmentFormModalProps {
  equipment: Equipment | null;
  open: boolean;
  onClose: () => void;
}

export const EquipmentFormModal = ({ equipment, open, onClose }: EquipmentFormModalProps) => {
  const { createEquipment, updateEquipment } = useFleetCRUD();
  const isEditMode = !!equipment;

  const form = useForm<EquipmentFormData>({
    resolver: zodResolver(equipmentFormSchema),
    defaultValues: equipment ? {
      name: equipment.name,
      category: equipment.category,
      status: equipment.status,
      required: equipment.required,
    } : {
      name: '',
      category: '',
      status: 'operational',
      required: false,
    },
  });

  // Update form when equipment changes
  useEffect(() => {
    if (equipment && open) {
      form.reset({
        name: equipment.name,
        category: equipment.category,
        status: equipment.status,
        required: equipment.required,
      });
    }
  }, [equipment, open, form]);

  const onSubmit = async (data: EquipmentFormData) => {
    if (isEditMode && equipment) {
      await updateEquipment.mutateAsync({
        id: equipment.id,
        data: data,
      });
    } else {
      // Add default values for required DB fields
      const today = new Date().toISOString().split('T')[0];
      const nextYear = new Date();
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      
      await createEquipment.mutateAsync({
        ...data,
        lastInspection: today,
        nextInspection: nextYear.toISOString().split('T')[0],
      });
    }
    
    handleClose();
  };

  const handleClose = () => {
    onClose();
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditMode ? 'Edit Equipment' : 'Add New Equipment'}</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Equipment Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Defibrillator, Oxygen Tank, etc." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Input placeholder="Medical, Communication, etc." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="operational">Operational</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="out_of_service">Out of Service</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="required"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <input
                      type="checkbox"
                      checked={field.value}
                      onChange={field.onChange}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel className="cursor-pointer">Required Equipment</FormLabel>
                    <p className="text-sm text-muted-foreground">
                      Mark this equipment as required for ambulance operations
                    </p>
                  </div>
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createEquipment.isPending || updateEquipment.isPending}
              >
                {createEquipment.isPending || updateEquipment.isPending 
                  ? 'Saving...' 
                  : isEditMode ? 'Update Equipment' : 'Add Equipment'
                }
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
