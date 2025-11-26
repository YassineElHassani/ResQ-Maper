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

const crewFormSchema = z.object({
  firstName: z.string().min(2, 'First name required'),
  lastName: z.string().min(2, 'Last name required'),
  role: z.enum(['paramedic', 'emt', 'nurse', 'driver']),
  phone: z.string().min(10, 'Valid phone number required'),
  certification: z.string().min(2, 'Certification required'),
  status: z.enum(['active', 'inactive', 'on_leave']),
});

type CrewFormData = z.infer<typeof crewFormSchema>;

interface CrewMember {
  id: string;
  firstName: string;
  lastName: string;
  role: 'paramedic' | 'emt' | 'nurse' | 'driver';
  phone: string;
  certification: string;
  status: 'active' | 'inactive' | 'on_leave';
}

interface CrewFormModalProps {
  crew: CrewMember | null;
  open: boolean;
  onClose: () => void;
}

export const CrewFormModal = ({ crew, open, onClose }: CrewFormModalProps) => {
  const { createCrew, updateCrew } = useFleetCRUD();
  const isEditMode = !!crew;

  const form = useForm<CrewFormData>({
    resolver: zodResolver(crewFormSchema),
    defaultValues: crew ? {
      firstName: crew.firstName,
      lastName: crew.lastName,
      role: crew.role,
      phone: crew.phone,
      certification: crew.certification,
      status: crew.status,
    } : {
      firstName: '',
      lastName: '',
      role: 'emt',
      phone: '',
      certification: '',
      status: 'active',
    },
  });

  // Update form when crew changes
  useEffect(() => {
    if (crew && open) {
      form.reset({
        firstName: crew.firstName,
        lastName: crew.lastName,
        role: crew.role,
        phone: crew.phone,
        certification: crew.certification,
        status: crew.status,
      });
    }
  }, [crew, open, form]);

  const onSubmit = async (data: CrewFormData) => {
    if (isEditMode && crew) {
      await updateCrew.mutateAsync({
        id: crew.id,
        data: data,
      });
    } else {
      // Add default values for required DB fields
      const nextYear = new Date();
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      
      await createCrew.mutateAsync({
        ...data,
        certificationExpiry: nextYear.toISOString().split('T')[0],
        hireDate: new Date().toISOString().split('T')[0],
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
          <DialogTitle>{isEditMode ? 'Edit Crew Member' : 'Add New Crew Member'}</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Role</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="paramedic">Paramedic</SelectItem>
                        <SelectItem value="emt">EMT</SelectItem>
                        <SelectItem value="nurse">Nurse</SelectItem>
                        <SelectItem value="driver">Driver</SelectItem>
                      </SelectContent>
                    </Select>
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
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="on_leave">On Leave</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="+1234567890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="certification"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Certification</FormLabel>
                  <FormControl>
                    <Input placeholder="EMT-B, Paramedic, etc." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createCrew.isPending || updateCrew.isPending}
              >
                {createCrew.isPending || updateCrew.isPending 
                  ? 'Saving...' 
                  : isEditMode ? 'Update Crew' : 'Add Crew Member'
                }
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
