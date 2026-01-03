"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function I140Form() {
  const [petitionType, setPetitionType] = useState<string>("");
  const [filingType, setFilingType] = useState<string>("");
  const [processingType, setProcessingType] = useState<string>("");

  return (
    <div className="flex items-center justify-center p-10">
      <form className="sm:mx-auto sm:max-w-7xl">
        <h3 className="text-xl font-semibold text-foreground">
          Form I-140: Immigrant Petition for Alien Worker
        </h3>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8 space-y-12">
            {/* Part 1: Information About the Petitioner */}
            <Card>
              <CardHeader>
                <CardTitle>
                  Part 1. Information About the Person or Organization Filing
                  This Petition
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label>If an individual is filing:</Label>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="petitioner-last-name">
                        Family Name (Last Name)
                      </Label>
                      <Input id="petitioner-last-name" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="petitioner-first-name">
                        Given Name (First Name)
                      </Label>
                      <Input id="petitioner-first-name" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="petitioner-middle-name">
                        Middle Name
                      </Label>
                      <Input id="petitioner-middle-name" className="mt-1" />
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="company-name">
                    Company or Organization Name
                  </Label>
                  <Input id="company-name" className="mt-1" />
                </div>

                <Separator />

                <div className="space-y-4">
                  <Label>Mailing Address</Label>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <Label htmlFor="in-care-of">In Care Of Name</Label>
                      <Input id="in-care-of" className="mt-1" />
                    </div>
                    <div className="col-span-2">
                      <Label htmlFor="street">Street Number and Name</Label>
                      <Input id="street" className="mt-1" />
                    </div>
                    <div>
                      <Label>Apt. Ste. Flr.</Label>
                      <div className="flex gap-4 mt-1">
                        <label className="flex items-center gap-2">
                          <Checkbox />
                          <span>Apt.</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <Checkbox />
                          <span>Ste.</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <Checkbox />
                          <span>Flr.</span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="city">City or Town</Label>
                      <Input id="city" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select" />
                        </SelectTrigger>
                        <SelectContent>
                          {/* Add US states */}
                          <SelectItem value="CA">California</SelectItem>
                          {/* ... */}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="zip">ZIP Code</Label>
                      <Input id="zip" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="province">Province</Label>
                      <Input id="province" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="postal">Postal Code</Label>
                      <Input id="postal" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Input id="country" className="mt-1" />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div>
                    <Label htmlFor="ein">
                      IRS Employer Identification Number (EIN)
                    </Label>
                    <Input id="ein" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="ssn">
                      U.S. Social Security Number (if any)
                    </Label>
                    <Input id="ssn" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="online-account">
                      USCIS Online Account Number (if any)
                    </Label>
                    <Input id="online-account" className="mt-1" />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>
                    Are you a nonprofit organized as tax exempt or a
                    governmental research organization?
                  </Label>
                  <RadioGroup className="flex gap-8">
                    <label className="flex items-center gap-2">
                      <RadioGroupItem value="yes" />
                      Yes
                    </label>
                    <label className="flex items-center gap-2">
                      <RadioGroupItem value="no" />
                      No
                    </label>
                  </RadioGroup>
                </div>

                <div className="space-y-4">
                  <Label>
                    Do you currently employ a total of 25 or fewer full-time
                    equivalent employees in the United States?
                  </Label>
                  <RadioGroup className="flex gap-8">
                    <label className="flex items-center gap-2">
                      <RadioGroupItem value="yes" />
                      Yes
                    </label>
                    <label className="flex items-center gap-2">
                      <RadioGroupItem value="no" />
                      No
                    </label>
                  </RadioGroup>
                </div>
              </CardContent>
            </Card>

            {/* Part 2: Petition Type */}
            <Card>
              <CardHeader>
                <CardTitle>Part 2. Petition Type</CardTitle>
              </CardHeader>
              <CardContent>
                <Label>
                  This petition is being filed for (select only one):
                </Label>
                <RadioGroup
                  value={petitionType}
                  onValueChange={setPetitionType}
                  className="mt-4 space-y-3"
                >
                  <label className="flex items-center gap-3">
                    <RadioGroupItem value="extraordinary" />
                    An alien of extraordinary ability
                  </label>
                  <label className="flex items-center gap-3">
                    <RadioGroupItem value="professor" />
                    An outstanding professor or researcher
                  </label>
                  <label className="flex items-center gap-3">
                    <RadioGroupItem value="multinational" />A multinational
                    executive or manager
                  </label>
                  <label className="flex items-center gap-3">
                    <RadioGroupItem value="advanced-no-niw" />A member of the
                    professions holding an advanced degree or an alien of
                    exceptional ability (NOT seeking NIW)
                  </label>
                  <label className="flex items-center gap-3">
                    <RadioGroupItem value="professional" />A professional
                    (bachelor's degree or equivalent)
                  </label>
                  <label className="flex items-center gap-3">
                    <RadioGroupItem value="skilled" />A skilled worker (at least
                    2 years training/experience)
                  </label>
                  <label className="flex items-center gap-3">
                    <RadioGroupItem value="other-worker" />
                    Any other worker (less than 2 years)
                  </label>
                  <label className="flex items-center gap-3">
                    <RadioGroupItem value="niw" />
                    An alien applying for a National Interest Waiver (advanced
                    degree or exceptional ability)
                  </label>
                </RadioGroup>

                <Separator className="my-8" />

                <Label>This petition is being filed:</Label>
                <RadioGroup
                  value={filingType}
                  onValueChange={setFilingType}
                  className="mt-4 space-y-3"
                >
                  <label className="flex items-center gap-3">
                    <RadioGroupItem value="amend" />
                    To amend a previously filed petition
                  </label>
                  <label className="flex items-center gap-3">
                    <RadioGroupItem value="schedule" />
                    For the Schedule A, Group I or II designation
                  </label>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Part 3 and Part 4 would continue similarly, but truncated here for brevity */}
            {/* You can extend the same pattern for beneficiary info, addresses, dates, etc. */}

            <Separator className="my-10" />

            <div className="flex items-center justify-end space-x-4">
              <Button type="button" variant="ghost">
                Cancel
              </Button>
              <Button type="submit">Save Draft</Button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <Card className="bg-muted">
              <CardContent className="pt-6">
                <h4 className="text-sm font-semibold">
                  USCIS Form I-140 Guidance
                </h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  This form is for employers (or self-petitioners in certain
                  categories) to petition for an alien worker to become a
                  permanent resident.
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Badge variant="outline">Tip</Badge>
                    <span>Ensure you select only one petition type.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Badge variant="outline">Note</Badge>
                    <span>Fields marked with * are required.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
