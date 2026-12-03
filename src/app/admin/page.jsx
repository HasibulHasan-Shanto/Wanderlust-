
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  Package,
  X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { Textarea } from '@/components/ui/textarea';
import { authClient } from '@/lib/auth-client';

const categoryItems = {
  beach: 'Beach',
  adventure: 'Adventure',
  cultural: 'Cultural',
  city: 'City Break',
  luxury: 'Luxury',
  nature: 'Nature',
  wildlife: 'Wildlife',
  ski: 'Ski & Snow',
};

export default function AdminPage() {
  const router = useRouter();

  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAddTravel = async (e) => {
    e.preventDefault();

    if (!selectedCategory) {
      setError('Please select a category');
      return;
    }

    setLoading(true);
    setError('');


    try {
      const formData = new FormData(e.currentTarget);

      const userData = Object.fromEntries(formData.entries());
      // Add Selected Category
      userData.category = selectedCategory;

      console.log('Get user data:', userData);
      const { data, error } = await authClient.token()
      const token = data?.token
      console.log('verify from client', data);
      
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/add-destinations`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            authorization: `Bearer ${token}`
          },
          body: JSON.stringify(userData),
        }
      );

      if (!res.ok) {
        throw new Error('Failed to add travel package');
      }

      const afterSubmit = await res.json();

      console.log('After submit data:', afterSubmit);

      if (afterSubmit.insertedId) {
        router.push('/destinations');
        router.refresh();
      } else {
        throw new Error('Destination was not added');
      }

    } catch (error) {
      console.error(error);
      setError(error.message || 'Something went wrong');

    } finally {
      setLoading(false);
    }
  };

  const handleCancel = (e) => {
    e.currentTarget.form?.reset();
    setSelectedCategory('');
    setError('');
  };

  return (
    <>
      {/* Header */}
      <section className="bg-[#e5f5f9] py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <h1 className="text-4xl leading-tight tracking-tight text-zinc-950 sm:text-5xl">
            Admin Dashboard
          </h1>

          <p className="mt-3 text-base text-zinc-500">
            Overview of Wanderlast operations
          </p>

        </div>
      </section>

      {/* Add Travel Form */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">

          <Card className="p-8">

            <h2 className="text-center text-xl font-semibold text-zinc-900">
              Add New Travel Package
            </h2>

            <form onSubmit={handleAddTravel}>

              <div className="mt-8 space-y-5">

                {/* Destination Name */}
                <div className="space-y-2">
                  <Label htmlFor="destination-name" className="text-zinc-600">
                    Destination Name
                  </Label>

                  <Input
                    id="destination-name"
                    name="destinationName"
                    placeholder="Bali Paradise"
                    className="h-10 border-transparent bg-muted px-3.5"
                    required
                  />
                </div>

                {/* Country & Category */}
                <div className="grid gap-5 sm:grid-cols-2">

                  {/* Country */}
                  <div className="space-y-2">
                    <Label htmlFor="country" className="text-zinc-600">
                      Country
                    </Label>

                    <Input
                      id="country"
                      name="country"
                      placeholder="Indonesia"
                      className="h-10 border-transparent bg-muted px-3.5"
                      required
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-zinc-600">
                      Category
                    </Label>

                    <Select
                      value={selectedCategory}
                      onValueChange={setSelectedCategory}
                      required
                    >
                      <SelectTrigger
                        id="category"
                        className="h-10 w-full border-transparent bg-muted pl-3.5"
                      >
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>

                      <SelectContent>
                        {Object.entries(categoryItems).map(
                          ([value, label]) => (
                            <SelectItem
                              key={value}
                              value={value}
                            >
                              {label}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                </div>

                {/* Price & Duration */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <div className="space-y-2">
                    <Label htmlFor="price" className="text-zinc-600">
                      Price (USD)
                    </Label>

                    <Input
                      id="price"
                      name="price"
                      type="number"
                      min="1"
                      placeholder="e.g., 1299"
                      className="h-10 border-transparent bg-muted px-3.5"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration" className="text-zinc-600">
                      Duration
                    </Label>

                    <Input
                      id="duration"
                      name="duration"
                      placeholder="e.g., 7 Days/6 Nights"
                      className="h-10 border-transparent bg-muted px-3.5"
                      required
                    />
                  </div>

                </div>

                {/* Departure Date */}
                <div className="space-y-2">
                  <Label htmlFor="departure-date" className="text-zinc-600">
                    Departure Date
                  </Label>

                  <Input
                    id="departure-date"
                    name="departureDate"
                    type="date"
                    className="h-10 border-transparent bg-muted px-3.5"
                    required
                  />
                </div>

                {/* Image URL */}
                <div className="space-y-2">
                  <Label htmlFor="image-url" className="text-zinc-600">
                    Image URL
                  </Label>

                  <Input
                    id="image-url"
                    name="imageUrl"
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    className="h-10 border-transparent bg-muted px-3.5"
                    required
                  />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-zinc-600">
                    Description
                  </Label>

                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe the travel experience..."
                    className="min-h-32 border-transparent bg-muted px-3.5 py-2.5"
                    required
                  />
                </div>

              </div>

              {/* Error Message */}
              {error && (
                <p className="mt-4 text-sm text-red-500">
                  {error}
                </p>
              )}

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap justify-end gap-3">

                <Button
                  type="reset"
                  variant="outline"
                  disabled={loading}
                  onClick={handleCancel}
                  className="h-10 gap-2 border-red-200 bg-white px-5 font-medium text-red-600 hover:bg-red-50 hover:text-red-600"
                >
                  <X className="size-4" />
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={loading}
                  className="h-10 gap-2 bg-cyan-500 px-5 font-semibold text-white hover:bg-cyan-600"
                >
                  <Package className="size-4" />
                  {loading ? 'Adding...' : 'Add Travel Package'}
                </Button>

              </div>

            </form>

          </Card>

        </div>
      </section>
    </>
  );
}
