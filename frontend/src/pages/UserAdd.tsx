import { useState } from "react";
import type { FormEvent } from "react";
import { createUser, type CreateUser } from "../services/userservice";


const UserAdd = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    } else if (name.trim().length > 100) {
      newErrors.name = "Name cannot exceed 100 characters";
    }

    if (!age) {
      newErrors.age = "Age is required";
    } else if (Number(age) < 0 || Number(age) > 120) {
      newErrors.age = "Age must be between 0 and 120";
    }

    if (!city.trim()) {
      newErrors.city = "City is required";
    }

    if (!state.trim()) {
      newErrors.state = "State is required";
    }

    if (!pincode.trim()) {
      newErrors.pincode = "Pincode is required";
    } else if (
      pincode.trim().length < 4 ||
      pincode.trim().length > 10
    ) {
      newErrors.pincode =
        "Pincode must be between 4 and 10 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);

      const user: CreateUser = {
        name: name.trim(),
        age: Number(age),
        city: city.trim(),
        state: state.trim(),
        pincode: pincode.trim(),
      };

      await createUser(user);

      alert("User added successfully!");

      window.location.href = "/users";
    } catch (error) {
      console.error(error);
      alert("Unable to add user");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-2xl">

        {/* Form Container */}
        <div className="rounded-lg border border-slate-300 bg-white p-8 shadow-md">

          {/* Header */}
          <div className="mb-8 border-b border-slate-200 pb-5">
            <h1 className="text-3xl font-bold text-slate-800">
              Add User
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Enter the user details below
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-md text-justify font-semibold text-slate-700"
              >
                Name <span className="text-red-500">*</span>
              </label>

              <input
                id="name"
                type="text"
                value={name}
                maxLength={100}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Enter name"
                className={`w-full rounded-md border bg-slate-50 px-3 py-2.5 outline-none transition focus:bg-white focus:ring-2 ${
                  errors.name
                    ? "border-red-500 focus:ring-red-200"
                    : "border-slate-300 focus:border-blue-500 focus:ring-blue-200"
                }`}
              />

              {errors.name && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Age */}
            <div>
              <label
                htmlFor="age"
                className="mb-2 block text-md text-justify font-semibold text-slate-700"
              >
                Age <span className="text-red-500">*</span>
              </label>

              <input
                id="age"
                type="number"
                min={0}
                max={120}
                value={age}
                onChange={(event) =>
                  setAge(event.target.value)
                }
                placeholder="Enter age"
                className={`w-full rounded-md border bg-slate-50 px-3 py-2.5 outline-none transition focus:bg-white focus:ring-2 ${
                  errors.age
                    ? "border-red-500 focus:ring-red-200"
                    : "border-slate-300 focus:border-blue-500 focus:ring-blue-200"
                }`}
              />

              {errors.age && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.age}
                </p>
              )}
            </div>

            {/* City */}
            <div>
              <label
                htmlFor="city"
                className="mb-2 block text-md text-justify font-semibold text-slate-700"
              >
                City <span className="text-red-500">*</span>
              </label>

              <input
                id="city"
                type="text"
                value={city}
                onChange={(event) =>
                  setCity(event.target.value)
                }
                placeholder="Enter city"
                className={`w-full rounded-md border bg-slate-50 px-3 py-2.5 outline-none transition focus:bg-white focus:ring-2 ${
                  errors.city
                    ? "border-red-500 focus:ring-red-200"
                    : "border-slate-300 focus:border-blue-500 focus:ring-blue-200"
                }`}
              />

              {errors.city && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.city}
                </p>
              )}
            </div>

            {/* State */}
            <div>
              <label
                htmlFor="state"
                className="mb-2 block text-md text-justify font-semibold text-slate-700"
              >
                State <span className="text-red-500">*</span>
              </label>

              <input
                id="state"
                type="text"
                value={state}
                onChange={(event) =>
                  setState(event.target.value)
                }
                placeholder="Enter state"
                className={`w-full rounded-md border bg-slate-50 px-3 py-2.5 outline-none transition focus:bg-white focus:ring-2 ${
                  errors.state
                    ? "border-red-500 focus:ring-red-200"
                    : "border-slate-300 focus:border-blue-500 focus:ring-blue-200"
                }`}
              />

              {errors.state && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.state}
                </p>
              )}
            </div>

            {/* Pincode */}
            <div>
              <label
                htmlFor="pincode"
                className="mb-2 block text-md text-justify font-semibold text-slate-700"
              >
                Pincode <span className="text-red-500">*</span>
              </label>

              <input
                id="pincode"
                type="text"
                value={pincode}
                maxLength={10}
                onChange={(event) =>
                  setPincode(event.target.value)
                }
                placeholder="Enter pincode"
                className={`w-full rounded-md border bg-slate-50 px-3 py-2.5 outline-none transition focus:bg-white focus:ring-2 ${
                  errors.pincode
                    ? "border-red-500 focus:ring-red-200"
                    : "border-slate-300 focus:border-blue-500 focus:ring-blue-200"
                }`}
              />

              {errors.pincode && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.pincode}
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="mt-8 flex justify-end gap-3 border-t border-slate-200 pt-6">

              <a
                href="/users"
                className="rounded-md border border-slate-400 bg-white px-5 py-2.5 font-medium text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </a>

              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-md border border-blue-700 bg-blue-600 px-5 py-2.5 font-medium text-white shadow-sm hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
              >
                {isSubmitting
                  ? "Saving..."
                  : "Save User"}
              </button>

            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default UserAdd;