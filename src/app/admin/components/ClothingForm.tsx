
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { ClothingItem } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Sparkles, Trash2, X } from 'lucide-react';
import { getDressInfo } from '@/app/actions';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Label } from '@/components/ui/label';

const colorSchema = z.object({
    id: z.string(),
    color: z.string().min(1, 'Color name is required.'),
    quantity: z.coerce.number().min(0, 'Quantity must be 0 or more.'),
});

const formSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  description: z.string().min(10, 'Description is required.'),
  category: z.enum(['ready-made', 'tailored']),
  photoUrl: z.string().url('Please enter a valid URL.'),
  minPrice: z.coerce.number().min(0, 'Price cannot be negative.'),
  maxPrice: z.coerce.number().min(0, 'Price cannot be negative.'),
  colors: z.array(colorSchema),
  tags: z.array(z.string()),
}).refine(data => data.maxPrice >= data.minPrice, {
    message: "Max price cannot be less than min price.",
    path: ["maxPrice"],
});

type ClothingFormValues = z.infer<typeof formSchema>;

interface ClothingFormProps {
  onSubmit: (data: ClothingItem) => void;
  initialData?: ClothingItem | null;
  onClose: () => void;
}

export function ClothingForm({ onSubmit, initialData, onClose }: ClothingFormProps) {
  const [photoForAi, setPhotoForAi] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<ClothingFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: initialData?.id || undefined,
      name: initialData?.name || '',
      description: initialData?.description || '',
      category: initialData?.category || 'ready-made',
      photoUrl: initialData?.photoUrl || '',
      minPrice: initialData?.minPrice || 0,
      maxPrice: initialData?.maxPrice || 0,
      colors: initialData?.colors || [],
      tags: initialData?.tags || [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'colors',
  });
  
  const tags = form.watch('tags');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoForAi(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateDescription = async () => {
    if (!photoForAi) {
        toast({
            variant: "destructive",
            title: "No Photo Selected",
            description: "Please upload a photo to generate a description.",
        });
        return;
    }
    setIsAiLoading(true);
    const result = await getDressInfo(photoForAi);
    setIsAiLoading(false);

    if (result.error) {
        toast({ variant: "destructive", title: "AI Error", description: result.error });
    } else {
        if(result.description) form.setValue('description', result.description, { shouldValidate: true });
        if(result.tags) form.setValue('tags', result.tags, { shouldValidate: true });
        toast({ title: "AI Generation Complete", description: "Description and tags have been populated." });
    }
  };

  const processSubmit = (data: ClothingFormValues) => {
    const finalData: ClothingItem = {
      ...data,
      id: initialData?.id || `d${Date.now()}`,
    };
    onSubmit(finalData);
  };
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(processSubmit)}>
        <ScrollArea className="h-[65vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
              <div className="space-y-4">
                <div className="p-4 border-2 border-dashed rounded-lg text-center">
                    <Label htmlFor="ai-photo" className="font-body">Photo for AI Generation</Label>
                    <Input id="ai-photo" type="file" accept="image/*" onChange={handleFileChange} className="mt-2"/>
                    {photoForAi && <p className="text-xs text-muted-foreground mt-2">Photo ready for AI.</p>}
                    <Button type="button" onClick={handleGenerateDescription} disabled={!photoForAi || isAiLoading} className="mt-2 w-full" variant="outline">
                        <Sparkles className={`mr-2 h-4 w-4 ${isAiLoading ? 'animate-spin' : ''}`} />
                        {isAiLoading ? 'Generating...' : 'Generate Description & Tags'}
                    </Button>
                </div>
                
                <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel>Dress Name</FormLabel><FormControl><Input placeholder="e.g., Summer Floral Sundress" {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea placeholder="Describe the dress..." {...field} rows={5} /></FormControl><FormMessage /></FormItem>
                )} />

                <FormField control={form.control} name="tags" render={() => (
                    <FormItem>
                      <FormLabel>Tags</FormLabel>
                      <FormControl>
                        <div className="p-3 border rounded-md min-h-[40px] flex flex-wrap gap-2">
                          {tags.length > 0 ? tags.map((tag, i) => (
                            <Badge key={i} variant="secondary">{tag}</Badge>
                          )) : <p className="text-sm text-muted-foreground">AI-generated tags will appear here.</p>}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                )} />
              </div>

              <div className="space-y-4">
                 <FormField control={form.control} name="photoUrl" render={({ field }) => (
                    <FormItem><FormLabel>Sample Photo URL</FormLabel><FormControl><Input placeholder="https://placehold.co/600x800.png" {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <FormField control={form.control} name="category" render={({ field }) => (
                    <FormItem><FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                        <SelectContent><SelectItem value="ready-made">Ready-Made</SelectItem><SelectItem value="tailored">Tailored</SelectItem></SelectContent>
                    </Select><FormMessage /></FormItem>
                )} />

                <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="minPrice" render={({ field }) => (
                        <FormItem><FormLabel>Min Price (Ksh)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="maxPrice" render={({ field }) => (
                        <FormItem><FormLabel>Max Price (Ksh)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>
                
                <div>
                  <FormLabel>Color & Quantity Options</FormLabel>
                   <div className="space-y-2 mt-2">
                        {fields.map((field, index) => (
                            <div key={field.id} className="flex items-center gap-2">
                                <FormField control={form.control} name={`colors.${index}.color`} render={({ field }) => (
                                    <FormItem className="flex-1"><FormControl><Input placeholder="Color name" {...field} /></FormControl></FormItem>
                                )} />
                                <FormField control={form.control} name={`colors.${index}.quantity`} render={({ field }) => (
                                    <FormItem><FormControl><Input type="number" placeholder="Qty" className="w-24" {...field} /></FormControl></FormItem>
                                )} />
                                <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                    <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => append({ id: `c${Date.now()}`, color: '', quantity: 0 })}>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Color
                    </Button>
                </div>
              </div>
          </div>
        </ScrollArea>
        <div className="flex justify-end gap-2 p-4 border-t">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">{initialData ? 'Update Dress' : 'Add Dress'}</Button>
        </div>
      </form>
    </Form>
  );
}
