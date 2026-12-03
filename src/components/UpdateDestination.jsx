
'use client';

import React, { useState } from 'react';

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import {
    Field,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useRouter } from 'next/navigation';

const categoryItems = {
    beach: "Beach",
    adventure: "Adventure",
    cultural: "Cultural",
    city: "City Break",
    luxury: "Luxury",
    nature: "Nature",
    wildlife: "Wildlife",
    ski: "Ski & Snow",
};

const UpdateDestination = ({ destination }) => {
    const router = useRouter()
    const [show, setShow] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState(
        destination.category || ""
    );

    const handleUpdate = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const userData = Object.fromEntries(formData.entries());

        // console.log('Update User Details:', userData);

        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/add-destinations/${destination._id}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            }
        );
        const afterUpdate = await res.json()
        console.log('after update details', afterUpdate);
        if (afterUpdate.matchedCount > 0) {
            setShow(false)
            router.refresh()
        }
    };

    return (
        <Dialog open={show} onOpenChange={setShow}>
            <DialogTrigger render={<Button variant="outline">Edit Destination</Button>} />

            <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">

                <form onSubmit={handleUpdate}>

                    <DialogHeader>
                        <DialogTitle>Update Destination</DialogTitle>
                        <DialogDescription>
                            Update your destination information below.
                        </DialogDescription>
                    </DialogHeader>

                    <FieldGroup className="mt-5">

                        {/* Destination Name */}
                        <Field>
                            <FieldLabel htmlFor="destinationName">
                                Destination Name
                            </FieldLabel>

                            <Input
                                id="destinationName"
                                name="destinationName"
                                defaultValue={destination.destinationName}
                                required
                            />
                        </Field>

                        {/* Country & Category */}
                        <div className="grid grid-cols-2 gap-4">

                            <Field>
                                <FieldLabel htmlFor="country">
                                    Country
                                </FieldLabel>

                                <Input
                                    id="country"
                                    name="country"
                                    defaultValue={destination.country}
                                    required
                                />
                            </Field>

                            {/* Category */}
                            <Field>
                                <FieldLabel htmlFor="category">
                                    Category
                                </FieldLabel>

                                <Select
                                    value={selectedCategory}
                                    onValueChange={setSelectedCategory}
                                >
                                    <SelectTrigger className="w-full">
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

                                {/* Hidden Input for FormData */}
                                <input
                                    type="hidden"
                                    name="category"
                                    value={selectedCategory}
                                />
                            </Field>

                        </div>

                        {/* Image URL */}
                        <Field>
                            <FieldLabel htmlFor="imageUrl">
                                Image URL
                            </FieldLabel>

                            <Input
                                id="imageUrl"
                                name="imageUrl"
                                type="url"
                                defaultValue={destination.imageUrl}
                                required
                            />
                        </Field>

                        {/* Duration & Price */}
                        <div className="grid grid-cols-2 gap-4">

                            <Field>
                                <FieldLabel htmlFor="duration">
                                    Duration
                                </FieldLabel>

                                <Input
                                    id="duration"
                                    name="duration"
                                    placeholder="e.g. 5 Days 4 Nights"
                                    defaultValue={destination.duration}
                                    required
                                />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="price">
                                    Price ($)
                                </FieldLabel>

                                <Input
                                    id="price"
                                    name="price"
                                    type="number"
                                    min="0"
                                    defaultValue={destination.price}
                                    required
                                />
                            </Field>

                        </div>

                        {/* Departure Date */}
                        <Field>
                            <FieldLabel htmlFor="departureDate">
                                Departure Date
                            </FieldLabel>

                            <Input
                                id="departureDate"
                                name="departureDate"
                                type="date"
                                defaultValue={destination.departureDate?.slice(0, 10)}
                            />
                        </Field>

                        {/* Description */}
                        <Field>
                            <FieldLabel htmlFor="description">
                                Description
                            </FieldLabel>

                            <Textarea
                                id="description"
                                name="description"
                                rows={4}
                                defaultValue={destination.description}
                                required
                            />
                        </Field>

                    </FieldGroup>

                    <DialogFooter className="mt-6">

                        <DialogClose render={
                            <Button variant="outline" type="button">
                                Cancel
                            </Button>
                        } />

                        <Button
                            type="submit"
                            className="bg-teal-600 hover:bg-teal-700"
                        >
                            Save Changes
                        </Button>

                    </DialogFooter>

                </form>

            </DialogContent>
        </Dialog>
    );
};

export default UpdateDestination;
