import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function BusinessNewApplication() {
  const location = useLocation();
  const navigate = useNavigate();
  const application_type = location.state?.application_type || 'NEW';

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  

  const [formData, setFormData] = useState({
    
    // Step 1: Permit Information
    application_type: application_type,
    application_date: new Date().toISOString().split('T')[0],
    
    // Step 2: Applicant Information
    first_name: '',
    last_name: '',
    middle_name: '',
    suffix: '',
    contact_no: '',
    email: '',
    birthdate: '',
    sex: '',
    civil_status: '',
    citizenship: '',
    
    // Step 3: Address Information
    present_address: {
      present_house_bldg_no: '',
      present_building_name: '',
      present_block_no: '',
      present_lot_no: '',
      present_street: '',
      present_barangay: '',
      present_subdivision: '',
      present_city_municipality: '',
      present_province: '',
      present_zip_code: ''
    },
    permanent_address: {
      permanent_house_bldg_no: '',
      permanent_building_name: '',
      permanent_block_no: '',
      permanent_lot_no: '',
      permanent_street: '',
      permanent_barangay: '',
      permanent_subdivision: '',
      permanent_city_municipality: '',
      permanent_province: '',
      permanent_zip_code: ''
    },
    same_as_present: false,
    
    // Step 4: Business Information
    business_name: '',
    trade_name: '',
    business_structure: 'Sole Proprietorship',
    ownership_status: 'Owned',
    tin: '',
    registration_number: '',
    business_activity: '',
    business_description: '',
    monthly_rental: '',
    capital_investment: '',
    employees_within_lgu: '',
    total_employees: '',
    total_floor_area: '',
    
    // Step 5: Business Address
    business_address: {
      business_house_no: '',
      business_building: '',
      business_block_no: '',
      business_lot_no: '',
      business_street: '',
      business_barangay: '',
      business_subdivision: '',
      business_city_municipality: '',
      business_province: '',
      business_zip_code: ''
    },
    business_area: '',
    business_zone: '',
    
    // Step 6: Additional Information
    is_nano_enterprise: 'No',
    has_existing_permit: 'No',
    existing_permit_number: '',
    existing_permit_expiry: '',
    special_requirements: '',
    attachments: []
  });

  const steps = [
    { id: 1, title: 'Permit Information', description: 'Basic permit details' },
    { id: 2, title: 'Applicant Information', description: 'Personal details' },
    { id: 3, title: 'Address Information', description: 'Present and permanent address' },
    { id: 4, title: 'Business Information', description: 'Business details' },
    { id: 5, title: 'Business Address', description: 'Business location' },
    { id: 6, title: 'Additional Information', description: 'Other requirements' }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSameAddressChange = (e) => {
    const checked = e.target.checked;
    setFormData(prev => ({
      ...prev,
      same_as_present: checked,
      permanent_address: checked ? prev.present_address : prev.permanent_address
    }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);


  try {
    const response = await fetch('http://localhost:3001/user/businessapplication/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }, // must be application/json
      body: JSON.stringify(formData)
    });


    const data = await response.json();
    if (data.success) {
      setSubmitStatus({ type: 'success', message: 'Application submitted successfully!' });
      setTimeout(() => {
        navigate('/user/dashboard');
      }, 2000);
    } else {
      setSubmitStatus({ type: 'error', message: data.message });
    }
  } catch (error) {
    setSubmitStatus({ type: 'error', message: 'Failed to submit application' });
  } finally {
    setIsSubmitting(false);
  }
};


  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Permit Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="application_type" className="block mb-2 font-medium">Permit Type</label>
                <input
                  type="text"
                  name="application_type"
                  value={formData.application_type}
                  readOnly
                  className="w-full p-3 border rounded-lg bg-gray-100"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Application Date</label>
                <input
                  type="date"
                  name="application_date"
                  value={formData.application_date}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Applicant Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor='first_name' className="block mb-2 font-medium">First Name *</label>
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label htmlFor='middle_name' className="block mb-2 font-medium">Middle Name *</label>
                <input
                  type="text"
                  name="middle_name"
                  value={formData.middle_name}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label htmlFor='last_name' className="block mb-2 font-medium">Last Name *</label>
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label htmlFor='suffix' className="block mb-2 font-medium">Suffix *</label>
                <input
                  type="text"
                  name="suffix"
                  value={formData.suffix}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label htmlFor='email' className="block mb-2 font-medium">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label htmlFor='contact_no' className="block mb-2 font-medium">Contact No. *</label>
                <input
                  type="tel"
                  name="contact_no"
                  value={formData.contact_no}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
                <div>
                <label htmlFor='sex' className="block mb-2 font-medium">Sex *</label>
                <select
                  name="sex"
                  value={formData.sex}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                >
                  <option value="">Select Sex</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
                <div>
                <label htmlFor='birthdate' className="block mb-2 font-medium">Birth Date *</label>
                <input
                  type="date"
                  name="birthdate"
                  value={formData.birthdate}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required/>
              </div>
              <div>
                <label htmlFor='citizenship' className="block mb-2 font-medium">Citizenship *</label>
                <input
                  type="text"
                  name="citizenship"
                  value={formData.citizenship}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label htmlFor='civil_status' className="block mb-2 font-medium">Civil Status *</label>
                <select
                  name="civil_status"
                  value={formData.civil_status}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                >
                  <option value="">Select Civil Status</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Widowed">Widowed</option>
                  <option value="Divorced">Divorced</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Address Information</h3>
            
            <div className="space-y-4">
              <h4 className="text-lg font-medium">Present Address *</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor='present_address.present_house_bldg_no' className="block mb-2 font-medium">House/Building Number</label>
                  <input
                    type="text"
                    name="present_address.present_house_bldg_no"
                    value={formData.present_address.present_house_bldg_no}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 font-medium">Building Name</label>
                  <input
                    type="text"
                    name="present_address.present_building_name"
                    value={formData.present_address.present_building_name}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                  />
                </div>
                <div>
                  <label htmlFor='present_address.present_block_no' className="block mb-2 font-medium">Block No.</label>
                  <input
                    type="text"
                    name="present_address.present_block_no"
                    value={formData.present_address.present_block_no}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label htmlFor='present_address.present_lot_no' className="block mb-2 font-medium">Lot No.</label>
                  <input
                    type="text"
                    name="present_address.present_lot_no"
                    value={formData.present_address.present_lot_no}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label htmlFor='present_address.present_street' className="block mb-2 font-medium">Street</label>
                  <input
                    type="text"
                    name="present_address.present_street"
                    value={formData.present_address.present_street}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label htmlFor='present_address.present_barangay' className="block mb-2 font-medium">Barangay</label>
                  <input
                    type="text"
                    name="present_address.present_barangay"
                    value={formData.present_address.present_barangay}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label htmlFor='present_address.present_subdivision' className="block mb-2 font-medium">Subdivision</label>
                  <input
                    type="text"
                    name="present_address.present_subdivision"
                    value={formData.present_address.present_subdivision}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label htmlFor='present_address.present_city_municipality' className="block mb-2 font-medium">City/Municipality</label>
                  <input
                    type="text"
                    name="present_address.present_city_municipality"
                    value={formData.present_address.present_city_municipality}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label htmlFor='present_address.present_province' className="block mb-2 font-medium">Province</label>
                  <input
                    type="text"
                    name="present_address.present_province"
                    value={formData.present_address.present_province}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label htmlFor='present_address.present_zip_code' className="block mb-2 font-medium">ZIP Code</label>
                  <input
                    type="text"
                    name="present_address.present_zip_code"
                    value={formData.present_address.present_zip_code}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="same_as_present"
                  checked={formData.same_as_present}
                  onChange={handleSameAddressChange}
                  className="mr-2"
                />
                <label className="font-medium">Same as present address</label>
              </div>
              
              {!formData.same_as_present && (
                <>
                  <h4 className="text-lg font-medium">Permanent Address *</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-2 font-medium">House/Building Number</label>
                      <input
                        type="text"
                        name="permanent_address.permanent_house_bldg_no"
                        value={formData.permanent_address.permanent_house_bldg_no}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                      />
                    </div>
                    <div>
                      <label className="block mb-2 font-medium">Building Name</label>
                      <input
                        type="text"
                        name="permanent_address.permanent_building_name"
                        value={formData.permanent_address.permanent_building_name}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block mb-2 font-medium">Street</label>
                      <input
                        type="text"
                        name="permanent_address.permanent_street"
                        value={formData.permanent_address.permanent_street}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                      />
                    </div>
                    <div>
                      <label className="block mb-2 font-medium">Barangay</label>
                      <input
                        type="text"
                        name="permanent_address.permanent_barangay"
                        value={formData.permanent_address.permanent_barangay}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                      />
                    </div>
                    <div>
                      <label className="block mb-2 font-medium">City/Municipality</label>
                      <input
                        type="text"
                        name="permanent_address.permanent_city_municipality"
                        value={formData.permanent_address.permanent_city_municipality}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                      />
                    </div>
                    <div>
                      <label className="block mb-2 font-medium">Province</label>
                      <input
                        type="text"
                        name="permanent_address.permanent_province"
                        value={formData.permanent_address.permanent_province}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                      />
                    </div>
                    <div>
                      <label className="block mb-2 font-medium">ZIP Code</label>
                      <input
                        type="text"
                        name="permanent_address.permanent_zip_code"
                        value={formData.permanent_address.permanent_zip_code}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Business Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 font-medium">Business Name *</label>
                <input
                  type="text"
                  name="business_name"
                  value={formData.business_name}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Trade Name</label>
                <input
                  type="text"
                  name="trade_name"
                  value={formData.trade_name}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Form of Organization *</label>
                <select
                  name="form_of_organization"
                  value={formData.form_of_organization}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                >
                  <option value="Sole Proprietorship">Sole Proprietorship</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Corporation">Corporation</option>
                  <option value="Cooperative">Cooperative</option>
                </select>
              </div>
              <div>
                <label className="block mb-2 font-medium">Ownership Status *</label>
                <select
                  name="ownership_status"
                  value={formData.ownership_status}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                >
                  <option value="Owned">Owned</option>
                  <option value="Leased">Leased</option>
                  <option value="Rented">Rented</option>
                </select>
              </div>
              <div>
                <label className="block mb-2 font-medium">Registration Number</label>
                <input
                  type="text"
                  name="dti_sec_cda_reg_no"
                  value={formData.dti_sec_cda_reg_no}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Business Activity *</label>
              
              <select
                name="activity_type"
                value={formData.activity_type}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
                required
              >
                <option value="">Select an activity</option>
                <option value="Trading / Retail / Wholesale">Trading / Retail / Wholesale</option>
                <option value="Food & Beverage">Food & Beverage</option>
                <option value="Services">Services</option>
                <option value="Financial Institutions">Financial Institutions</option>
                <option value="Health & Wellness">Health & Wellness</option>
                <option value="Industrial / Manufacturing">Industrial / Manufacturing</option>
                <option value="Real Estate & Leasing">Real Estate & Leasing</option>
                <option value="Transportation & Utilities">Transportation & Utilities</option>
                <option value="Home-based & Online">Home-based & Online</option>
                <option value="Special & Regulated Businesses">Special & Regulated Businesses</option>
                <option value="Others">Others</option>
              </select>

              {formData.activity_type === "Others" && (
               <input
                 type="text"
                 name="other_activity"
                 value={formData.other_activity}
                 onChange={handleChange}
                 placeholder="Please specify"
                className="w-full p-3 border rounded-lg mt-2" required
              />
    )}

              </div>
              <div className="md:col-span-2">
                <label className="block mb-2 font-medium">Business Description *</label>
                <textarea
                  name="business_description"
                  value={formData.business_description}
                  onChange={handleChange}
                  rows="3"
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Capital Investment</label>
                <input
                  type="number"
                  name="capital_investment"
                  value={formData.capital_investment}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Number of Employees</label>
                <input
                  type="number"
                  name="total_employees"
                  value={formData.total_employees}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4">Business Address</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 font-medium">House/Building Number *</label>
                <input
                  type="text"
                  name="business_address.business_house_no"
                  value={formData.business_address.business_house_no}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Building Name</label>
                <input
                  type="text"
                  name="business_address.business_building"
                  value={formData.business_address.business_building}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Street *</label>
                <input
                  type="text"
                  name="business_address.business_street"
                  value={formData.business_address.business_street}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Barangay *</label>
                <input
                  type="text"
                  name="business_address.business_barangay"
                  value={formData.business_address.business_barangay}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">City/Municipality *</label>
                <input
                  type="text"
                  name="business_address.business_city_municipality"
                  value={formData.business_address.business_city_municipality}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Province *</label>
                <input
                  type="text"
                  name="business_address.business_province"
                  value={formData.business_address.business_province}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">ZIP Code</label>
                <input
                  type="text"
                  name="business_address.business_zip_code"
                  value={formData.business_address.business_zip_code}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Business Area (sq.m.)</label>
                <input
                  type="number"
                  name="business_area"
                  value={formData.business_area}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Business Zone</label>
                <select
                  name="business_zone"
                  value={formData.business_zone}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                >
                  <option value="">Select Zone</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Residential">Residential</option>
                  <option value="Mixed Use">Mixed Use</option>
                </select>
              </div>
            </div>
          </div>
        );

   case 6:
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold mb-4">Requirements</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nano Enterprise */}
        <div>
          <label className="block mb-2 font-medium">Nano Enterprise?</label>
          <select
            name="is_nano_enterprise"
            value={formData.is_nano_enterprise}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          >
            <option value="No">No</option>
            <option value="Yes">Yes</option>
          </select>
        </div>

        {/* Existing Permit */}
        <div>
          <label className="block mb-2 font-medium">Has Existing Permit?</label>
          <select
            name="has_existing_permit"
            value={formData.has_existing_permit}
            onChange={(e) => {
              handleChange(e);
              if (e.target.value === "No") {
                setTimeout(() => {
                  setCurrentStep((prev) => prev + 1);
                }, 300);
              }
            }}
            className="w-full p-3 border rounded-lg"
          >
            <option value="No">No</option>
            <option value="Yes">Yes</option>
          </select>
        </div>

        {/* If Yes → Require more info */}
        {formData.has_existing_permit === "Yes" && (
          <>
            <div>
              <label className="block mb-2 font-medium">Existing Permit Number</label>
              <input
                type="text"
                name="existing_permit_number"
                value={formData.existing_permit_number}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
                required
              />
            </div>
            <div>
              <label className="block mb-2 font-medium">Existing Permit Expiry</label>
              <input
                type="date"
                name="existing_permit_expiry"
                value={formData.existing_permit_expiry}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
                required
              />
            </div>

            {/* 🔹 Other Special Requirements (File Uploads) */}
            <div className="md:col-span-2 space-y-4">
              <h4 className="text-lg font-semibold">Other Required Documents</h4>
              {[
                "Tax Incentive Certificates",
                "Community Tax Certificate (Cedula)",
                "BMBE Certificate of Authority from DTI",
                "Letter of No Objection (LONO)",
                "Gambling Regulatory Advisory Council Resolution (GRAC)",
                "Special Permit / Fixed Term Special Permit",
                "Market Certificate",
                "Certificate of PEZA Accreditation",
                "Certificate of Exemption from DOST",
                "ID of Authorized Representative",
                "Signed Authorization Form",
              ].map((doc, idx) => (
                <div key={idx}>
                  <label className="block mb-2 font-medium">{doc}</label>
                  <input
                    type="file"
                    accept=".jpeg,.jpg,.png,.pdf,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file && file.size > 5 * 1024 * 1024) {
                        alert("File size must not exceed 5MB");
                        e.target.value = "";
                        return;
                      }
                      setFormData({
                        ...formData,
                        other_requirements: {
                          ...formData.other_requirements,
                          [doc]: file,
                        },
                      });
                    }}
                    className="w-full p-3 border rounded-lg"
                  />
                  <p className="text-sm text-gray-500">
                    Allowed: .jpeg, .jpg, .png, .pdf, .doc, .docx (Max: 5MB)
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Special Requirements Free Text */}
        <div className="md:col-span-2">
          <label className="block mb-2 font-medium">Special Requirements / Notes</label>
          <textarea
            name="special_requirements"
            value={formData.special_requirements}
            onChange={handleChange}
            rows="3"
            className="w-full p-3 border rounded-lg"
            placeholder="Any special notes or additional information..."
          />
        </div>
      </div>
    </div>
  );


      default:
        return null;
    }
  };

  return (
    <div className="mx-1 mt-1 p-6 dark:bg-slate-900 bg-white dark:text-slate-300 rounded-lg min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold">Business Permit Application</h1>
          <p className="text-gray-600 dark:text-slate-400 mt-2">
            Permit Type: <span className="font-semibold text-orange-600">{application_type}</span>
          </p>
        </div>
        <button
          onClick={() => navigate('/user/businesspermit')}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Change Type
        </button>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                currentStep >= step.id 
                  ? 'bg-orange-600 border-orange-600 text-white' 
                  : 'border-gray-300 text-gray-500'
              }`}>
                {step.id}
              </div>
              <div className="ml-3 hidden md:block">
                <p className={`text-sm font-medium ${
                  currentStep >= step.id ? 'text-orange-600' : 'text-gray-500'
                }`}>
                  {step.title}
                </p>
                <p className="text-xs text-gray-500">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className={`hidden md:block w-16 h-0.5 mx-4 ${
                  currentStep > step.id ? 'bg-orange-600' : 'bg-gray-300'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {submitStatus && (
        <div className={`p-4 mb-6 rounded ${
          submitStatus.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {submitStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {renderStepContent()}

        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-lg font-semibold ${
              currentStep === 1 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : 'bg-gray-500 hover:bg-gray-600 text-white'
            }`}
          >
            Previous
          </button>

          {currentStep < steps.length ? (
            <button
              type="button"
              onClick={nextStep}
              className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-3 rounded-lg font-semibold ${
                isSubmitting 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-orange-600 hover:bg-orange-700 text-white'
              }`}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
