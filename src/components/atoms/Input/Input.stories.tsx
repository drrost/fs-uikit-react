import {ChangeEvent, useState} from 'react';
import {Input, InputProps, InputType} from './Input';
import SearchIcon from '../../../assets/icons/SearchIcon';
import UserIcon from '../../../assets/icons/UserIcon';

export default {
  title: 'Atoms/Input',
  component: Input,
  argTypes: {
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
          InputType.TIME,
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
    showCopyButton: {
      control: 'boolean',
      defaultValue: false,
    },
  },
};

// Template for creating stories
const Template = (args: InputProps) => <Input {...args} />;

// Basic input story
export const Basic = Template.bind({});
Basic.args = {
  placeholder: 'Basic input',
};


// Required input
export const Required = Template.bind({});
Required.args = {
  placeholder: 'Required input',
  required: true,
};

// Disabled input
export const Disabled = Template.bind({});
Disabled.args = {
  placeholder: 'Disabled input',
  disabled: true,
  value: 'This input is disabled',
};

// Error state
export const Error = Template.bind({});
Error.args = {
  placeholder: 'Input with error',
  error: true,
  errorMessage: 'This field has an error',
};

// Input types
export const InputTypes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <Input placeholder="Text input" type={InputType.TEXT} />
    <Input placeholder="Password input" type={InputType.PASSWORD} />
    <Input placeholder="Email input" type={InputType.EMAIL} />
    <Input placeholder="Number input" type={InputType.NUMBER} />
    <Input placeholder="Tel input" type={InputType.TEL} />
    <Input placeholder="URL input" type={InputType.URL} />
    <Input placeholder="Time input" type={InputType.TIME} />
    <Input type={InputType.COLOR_PICKER} value="#ff0000" />
    <Input 
      placeholder="Select input" 
      type={InputType.SELECT} 
      options={[
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
        { value: 'option3', label: 'Option 3' }
      ]} 
    />
  </div>
);

// Interactive input with state
export const Interactive = () => {
  const [value, setValue] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Input 
        placeholder="Type something..."
        value={value}
        onChange={handleChange}
      />
      <div>Current value: {value}</div>
    </div>
  );
};

// Select dropdown example
export const SelectDropdown = () => {
  const [selectedValue, setSelectedValue] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(e.target.value);
  };

  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
    { value: 'option4', label: 'Option 4' },
    { value: 'option5', label: 'Option 5' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
      <h3>Basic Select</h3>
      <Input 
        placeholder="Оберіть значення"
        type={InputType.SELECT}
        options={options}
        value={selectedValue}
        onChange={handleChange}
      />

      <div style={{ marginTop: '1rem' }}>
        Selected value: {selectedValue}
      </div>

      <h3 style={{ marginTop: '2rem' }}>Disabled Select</h3>
      <Input 
        placeholder="Disabled select"
        type={InputType.SELECT}
        options={options}
        disabled
      />

      <h3 style={{ marginTop: '2rem' }}>Select with Error</h3>
      <Input 
        placeholder="Select with error"
        type={InputType.SELECT}
        options={options}
        error
        errorMessage="Please select a valid option"
      />
    </div>
  );
};

// Input with Copy Button
export const WithCopyButton = Template.bind({});
WithCopyButton.args = {
  placeholder: 'Input with copy button',
  value: 'Click the copy icon to copy this text',
  showCopyButton: true,
};

// Input with Copy Button - Disabled
export const WithCopyButtonDisabled = Template.bind({});
WithCopyButtonDisabled.args = {
  placeholder: 'Disabled input with copy button',
  value: 'This text cannot be copied',
  disabled: true,
  showCopyButton: true,
};

// Input with Copy Button - Error
export const WithCopyButtonError = Template.bind({});
WithCopyButtonError.args = {
  placeholder: 'Input with copy button and error',
  value: 'This input has an error',
  error: true,
  errorMessage: 'This field has an error',
  showCopyButton: true,
};

// Interactive Input with Copy Button
export const InteractiveWithCopyButton = () => {
  const [value, setValue] = useState('Type something to enable copy button');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Input 
        placeholder="Type something..."
        value={value}
        onChange={handleChange}
        showCopyButton={true}
      />
      <div>Current value: {value}</div>
    </div>
  );
};

// Input with Left Icon
export const WithLeftIcon = Template.bind({});
WithLeftIcon.args = {
  placeholder: 'Search...',
  leftIcon: <SearchIcon width={16} height={16} />,
};

// Input with Left Icon and Value
export const WithLeftIconAndValue = Template.bind({});
WithLeftIconAndValue.args = {
  placeholder: 'Search...',
  value: 'Search query',
  leftIcon: <SearchIcon width={16} height={16} />,
};

// Interactive Input with Left Icon
export const InteractiveWithLeftIcon = () => {
  const [value, setValue] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Input 
        placeholder="Search..."
        value={value}
        onChange={handleChange}
        leftIcon={<SearchIcon width={16} height={16} />}
      />
      <div>Current value: {value}</div>
    </div>
  );
};

// Different Input Types with Left Icons
export const InputTypesWithLeftIcons = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <Input placeholder="Text input with icon" type={InputType.TEXT} leftIcon={<UserIcon width={16} height={16} />} />
    <Input placeholder="Password input with icon" type={InputType.PASSWORD} leftIcon={<UserIcon width={16} height={16} />} />
    <Input placeholder="Email input with icon" type={InputType.EMAIL} leftIcon={<UserIcon width={16} height={16} />} />
    <Input placeholder="Select input with icon" type={InputType.SELECT} leftIcon={<UserIcon width={16} height={16} />} options={[
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
      { value: 'option3', label: 'Option 3' }
    ]} />
    <Input placeholder="Textarea with icon" type={InputType.TEXT_AREA} leftIcon={<UserIcon width={16} height={16} />} />
  </div>
);

export const MultiselectStates = () => {
  const options = [
    { value: 'one', label: 'Label 1' },
    { value: 'two', label: 'Label 2' },
    { value: 'three', label: 'Label 3' },
    { value: 'four', label: 'Label 4' },
    { value: 'five', label: 'Label 5' },
    { value: 'six', label: 'Label 6' },
  ];
  const [selected, setSelected] = useState(['one', 'two', 'three']);

  return (
    <div style={{ width: 240, display: 'grid', gap: 24 }}>
      <Input
        type={InputType.MULTISELECT}
        placeholder="Select"
        options={options}
      />
      <Input
        type={InputType.MULTISELECT}
        placeholder="Selected values"
        options={options}
        value={selected}
        onChange={(event) => {
          setSelected(event.target.value as unknown as string[]);
        }}
      />
      <Input
        type={InputType.MULTISELECT_SEARCHABLE}
        placeholder="Search and select"
        options={options}
      />
      <Input
        type={InputType.MULTISELECT}
        placeholder="Disabled"
        options={options}
        value={['one']}
        disabled
      />
      <Input
        type={InputType.MULTISELECT}
        placeholder="Select"
        options={options}
        error
        errorMessage="Choose at least one value"
      />
    </div>
  );
};

export const MultiselectExample = () => {
  const [selected, setSelected] = useState<string[]>([]);

  const options = [
    { value: 'kiev', label: 'Київ' },
    { value: 'lviv', label: 'Львів' },
    { value: 'kharkiv', label: 'Харків' },
    { value: 'odesa', label: 'Одеса' },
    { value: 'dnipro', label: 'Дніпро' },
  ];

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value as unknown as string[];
    setSelected(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '480px' }}>
      <Input
        placeholder="Виберіть міста"
        type={InputType.MULTISELECT}
        options={options}
        value={selected}
        onChange={handleChange}
      />
      <div>Обрано: {selected.join(', ') || 'нічого'}</div>
    </div>
  );
};

export const MultiselectSearchableExample = () => {
  const [selected, setSelected] = useState(['city_1', 'city_2', 'city_3']);

  // Generate a large list of options to demonstrate search
  const options = Array.from({ length: 200 }).map((_, i) => ({
    value: `city_${i + 1}`,
    label: `Місто ${i + 1}`,
  }));

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value as unknown as string[];
    setSelected(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '480px' }}>
      <Input
        placeholder="Почніть вводити для пошуку..."
        type={InputType.MULTISELECT_SEARCHABLE}
        options={options}
        value={selected}
        onChange={handleChange}
      />
      <div>Обрано: {selected.join(', ') || 'нічого'}</div>
    </div>
  );
};

export const FormExample = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    country: '',
  });
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    password: false,
    phone: false,
    country: false,
  });

  const countryOptions = [
    { value: 'us', label: 'United States' },
    { value: 'ca', label: 'Canada' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'au', label: 'Australia' },
    { value: 'de', label: 'Germany' },
    { value: 'fr', label: 'France' },
    { value: 'jp', label: 'Japan' },
  ];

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
      country: !formData.country,
    };

    setErrors(newErrors);

    if (!Object.values(newErrors).some(Boolean)) {
      alert('Form submitted successfully!');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
      <Input 
        placeholder="Enter your full name"
        value={formData.name}
        onChange={handleChange('name')}
        required
        error={errors.name}
        errorMessage="Name is required"
      />
      <Input 
        placeholder="Enter your email"
        type={InputType.EMAIL}
        value={formData.email}
        onChange={handleChange('email')}
        required
        error={errors.email}
        errorMessage="Valid email is required"
      />
      <Input 
        placeholder="Enter your password"
        type={InputType.PASSWORD}
        value={formData.password}
        onChange={handleChange('password')}
        required
        error={errors.password}
        errorMessage="Password must be at least 6 characters"
      />
      <Input 
        placeholder="Enter your phone number"
        type={InputType.TEL}
        value={formData.phone}
        onChange={handleChange('phone')}
        required
        error={errors.phone}
        errorMessage="Phone number is required"
      />
      <Input 
        placeholder="Select your country"
        type={InputType.SELECT}
        options={countryOptions}
        value={formData.country}
        onChange={handleChange('country')}
        required
        error={errors.country}
        errorMessage="Country is required"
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


// Color Picker example
export const ColorPicker = () => {
  const [color, setColor] = useState('#00ffcc');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '300px' }}>
      <Input type={InputType.COLOR_PICKER} value={color} onChange={handleChange} />
      <div>Selected color: {color}</div>
    </div>
  );
};

export const SelectSearchableExample = () => {
  const [value, setValue] = useState('');
  const options = [
    {value: 'kyiv', label: 'Київ'},
    {value: 'lviv', label: 'Львів'},
    {value: 'odesa', label: 'Одеса'},
    {value: 'dnipro', label: 'Дніпро'},
    {value: 'kharkiv', label: 'Харків'},
    {value: 'poltava', label: 'Полтава'},
  ];

  return (
    <div style={{width: 240, display: 'grid', gap: 24}}>
      <Input
        type={InputType.SELECT_SEARCHABLE}
        placeholder="Пошук міста"
        options={options}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <Input
        type={InputType.SELECT_SEARCHABLE}
        placeholder="Пошук міста"
        options={options}
        value="kyiv"
        disabled
      />
      <Input
        type={InputType.SELECT_SEARCHABLE}
        placeholder="Пошук міста"
        options={options}
        error
        errorMessage="Оберіть місто"
      />
    </div>
  );
};
