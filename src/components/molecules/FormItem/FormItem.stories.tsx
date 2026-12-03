import {ChangeEvent, useState} from 'react';
import {FormItem, FormItemProps} from './FormItem';
import {InputType} from '../../atoms/Input/Input';

export default {
  title: 'Molecules/FormItem',
  component: FormItem,
  argTypes: {
    label: {
      control: 'text',
      defaultValue: 'Form Label',
    },
    value: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
      defaultValue: 'Placeholder text',
    },
    type: {
      control: { 
        type: 'select', 
        options: [
          InputType.TEXT,
          InputType.PASSWORD,
          InputType.EMAIL,
          InputType.NUMBER,
          InputType.TEL,
          InputType.URL,
          InputType.SELECT,
          InputType.SELECT_SEARCHABLE,
          InputType.MULTISELECT,
          InputType.MULTISELECT_SEARCHABLE,
          InputType.DATE,
          InputType.TIME,
          InputType.TEXT_AREA,
          InputType.COLOR_PICKER
        ] 
      },
      defaultValue: InputType.TEXT,
    },
    disabled: {
      control: 'boolean',
      defaultValue: false,
    },
    required: {
      control: 'boolean',
      defaultValue: false,
    },
    error: {
      control: 'boolean',
      defaultValue: false,
    },
    errorMessage: {
      control: 'text',
      defaultValue: 'Error message',
      if: { arg: 'error', truthy: true },
    },
  },
};

// Template for creating stories
const Template = (args: FormItemProps) => <FormItem {...args} />;

// Basic form item story
export const Basic = Template.bind({});
Basic.args = {
  label: 'Username',
  placeholder: 'Enter your username',
};

// Required form item
export const Required = Template.bind({});
Required.args = {
  label: 'Email',
  placeholder: 'Enter your email',
  type: InputType.EMAIL,
  required: true,
};



// Disabled form item
export const Disabled = Template.bind({});
Disabled.args = {
  label: 'Read-only field',
  value: 'This input is disabled',
  disabled: true,
};

// Error state
export const Error = Template.bind({});
Error.args = {
  label: 'Username',
  placeholder: 'Enter your username',
  error: true,
  errorMessage: 'Username is already taken',
};

// Interactive form item with state
export const Interactive = () => {
  const [value, setValue] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
      <FormItem 
        label="Interactive Field"
        placeholder="Type something..."
        value={value}
        onChange={handleChange}
      />
      <div>Current value: {value}</div>
    </div>
  );
};

// Combined props
export const CombinedProps = Template.bind({});
CombinedProps.args = {
  label: 'Profile Information',
  placeholder: 'Enter your full name',
  required: true,
  type: InputType.TEXT,
};

// Form with multiple items
export const FormWithMultipleItems = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
  });
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    password: false,
    phone: false,
  });

  const handleChange = (field: string) => (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [field]: e.target.value,
    });

    // Clear error when typing
    if (errors[field as keyof typeof errors]) {
      setErrors({
        ...errors,
        [field]: false,
      });
    }
  };

  const handleSubmit = () => {
    const newErrors = {
      name: !formData.name,
      email: !formData.email || !/\S+@\S+\.\S+/.test(formData.email),
      password: !formData.password || formData.password.length < 6,
      phone: !formData.phone,
    };

    setErrors(newErrors);

    if (!Object.values(newErrors).some(Boolean)) {
      alert('Form submitted successfully!');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
      <FormItem 
        label="Full Name"
        placeholder="Enter your full name"
        value={formData.name}
        onChange={handleChange('name')}
        required
        error={errors.name}
        errorMessage="Name is required"
      />
      <FormItem 
        label="Email Address"
        placeholder="Enter your email"
        type={InputType.EMAIL}
        value={formData.email}
        onChange={handleChange('email')}
        required
        error={errors.email}
        errorMessage="Valid email is required"
      />
      <FormItem 
        label="Password"
        placeholder="Enter your password"
        type={InputType.PASSWORD}
        value={formData.password}
        onChange={handleChange('password')}
        required
        error={errors.password}
        errorMessage="Password must be at least 6 characters"
      />
      <FormItem 
        label="Phone Number"
        placeholder="Enter your phone number"
        type={InputType.TEL}
        value={formData.phone}
        onChange={handleChange('phone')}
        required
        error={errors.phone}
        errorMessage="Phone number is required"
      />
      <button 
        onClick={handleSubmit}
        style={{ 
          padding: '0.5rem 1rem', 
          backgroundColor: '#0066CC', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer',
          marginTop: '1rem'
        }}
      >
        Submit Form
      </button>
    </div>
  );
};

// Different input types
export const InputTypes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '500px' }}>
    <FormItem label="Text Input" placeholder="Text input" type={InputType.TEXT} />
    <FormItem label="Password Input" placeholder="Password input" type={InputType.PASSWORD} />
    <FormItem label="Email Input" placeholder="Email input" type={InputType.EMAIL} />
    <FormItem label="Number Input" placeholder="Number input" type={InputType.NUMBER} />
    <FormItem label="Tel Input" placeholder="Tel input" type={InputType.TEL} />
    <FormItem label="URL Input" placeholder="URL input" type={InputType.URL} />
    <FormItem label="Select Input" placeholder="Select input" type={InputType.SELECT} options={[
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3' }
    ]} />
    <FormItem label="Multiselect Input" placeholder="Choose options" type={InputType.MULTISELECT} options={[
      { value: 'opt1', label: 'Option 1' },
      { value: 'opt2', label: 'Option 2' },
      { value: 'opt3', label: 'Option 3' },
      { value: 'opt4', label: 'Option 4' }
    ]} />
    <FormItem label="Multiselect Searchable" placeholder="Search and select" type={InputType.MULTISELECT_SEARCHABLE} options={[
      { value: 'alpha', label: 'Alpha' },
      { value: 'beta', label: 'Beta' },
      { value: 'gamma', label: 'Gamma' },
      { value: 'delta', label: 'Delta' }
    ]} />
    <FormItem label="Date Input" placeholder="Date input" type={InputType.DATE} />
    <FormItem label="Time Input" placeholder="Time input" type={InputType.TIME} />
    <FormItem label="Textarea Input" placeholder="Textarea input" type={InputType.TEXT_AREA} />
    <FormItem label="Color Picker" type={InputType.COLOR_PICKER} value="#ff0000" />
  </div>
);

// Different input types row
export const InputTypesRow = () => (
  <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '1rem', maxWidth: '100%' }}>
    <FormItem label="Text" placeholder="Text" type={InputType.TEXT} required/>
    <FormItem label="Password" placeholder="Password" type={InputType.PASSWORD} />
    <FormItem label="Email" placeholder="Email" type={InputType.EMAIL} />
    <FormItem label="Number" placeholder="Number" type={InputType.NUMBER} />
    <FormItem label="Tel" placeholder="Tel" type={InputType.TEL} />
    <FormItem label="URL" placeholder="URL" type={InputType.URL} />
    <FormItem label="Select" placeholder="Select" type={InputType.SELECT} options={[
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3' }
    ]} />
    <FormItem label="Multiselect" placeholder="Choose..." type={InputType.MULTISELECT} options={[
      { value: 'opt1', label: 'Option 1' },
      { value: 'opt2', label: 'Option 2' },
      { value: 'opt3', label: 'Option 3' },
      { value: 'opt4', label: 'Option 4' }
    ]} />
    <FormItem label="Multiselect Searchable" placeholder="Search..." type={InputType.MULTISELECT_SEARCHABLE} options={[
      { value: 'alpha', label: 'Alpha' },
      { value: 'beta', label: 'Beta' },
      { value: 'gamma', label: 'Gamma' },
      { value: 'delta', label: 'Delta' }
    ]} />
    <FormItem label="Date" placeholder="Date" type={InputType.DATE} />
    <FormItem label="Time" placeholder="Time" type={InputType.TIME} />
    <FormItem label="Textarea" placeholder="Textarea" type={InputType.TEXT_AREA} />
    <FormItem label="Color" type={InputType.COLOR_PICKER} value="#00aaee" />
  </div>
);
