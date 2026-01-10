# StickyPanel Component

The StickyPanel component is a molecular-level UI element that sticks to the bottom of the page. It's designed to contain action buttons for forms, such as save, cancel, and delete.

## Usage

```tsx
import { StickyPanel } from '@/components/molecules/StickyPanel';

const MyFormPage = () => {
  const handleSave = () => {
    // Save logic
  };

  const handleCancel = () => {
    // Cancel logic
  };

  const handleDelete = () => {
    // Delete logic
  };

  return (
    <div className="my-form-page">
      {/* Form content */}
      <form>
        {/* Form fields */}
      </form>

      <StickyPanel
        primaryButtonText="Save"
        onPrimaryButtonClick={handleSave}
        secondaryButtonText="Cancel"
        onSecondaryButtonClick={handleCancel}
        destructiveButtonText="Delete"
        onDestructiveButtonClick={handleDelete}
      />
    </div>
  );
};
```

## Integration with PersonFormPage

To integrate the StickyPanel with the PersonFormPage, replace the existing button group at the bottom of the form with the StickyPanel component:

```tsx
// In PersonForm.tsx
import { StickyPanel } from '@/components/molecules/StickyPanel';

// Replace this:
<div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
  <Button 
    type="submit" 
    disabled={!formValid || isSubmitting}
  >
    Зберегти
  </Button>
  <Button
    variant={ButtonVariant.SECONDARY} 
    onClick={() => navigate('/user/persons')}
  >
    Скасувати
  </Button>
</div>

// With this:
<StickyPanel
  primaryButtonText="Зберегти"
  onPrimaryButtonClick={handleSubmit}
  primaryButtonDisabled={!formValid || isSubmitting}
  secondaryButtonText="Скасувати"
  onSecondaryButtonClick={() => navigate('/user/persons')}
/>
```

## Integration with CategoryFormPage

Similarly, for the CategoryFormPage:

```tsx
// In CategoryForm.tsx
import { StickyPanel } from '@/components/molecules/StickyPanel';

// Replace the existing button group with:
<StickyPanel
  primaryButtonText="Зберегти"
  onPrimaryButtonClick={handleSubmit}
  primaryButtonDisabled={!formValid || isSubmitting}
  secondaryButtonText="Скасувати"
  onSecondaryButtonClick={() => navigate('/user/categories')}
/>
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| primaryButtonText | string | Text for the primary action button |
| onPrimaryButtonClick | () => void | Handler for primary button click |
| primaryButtonDisabled | boolean | Whether the primary button is disabled |
| primaryButtonLoading | boolean | Whether the primary button is in loading state |
| secondaryButtonText | string | Text for the secondary action button |
| onSecondaryButtonClick | () => void | Handler for secondary button click |
| destructiveButtonText | string | Text for the destructive action button |
| onDestructiveButtonClick | () => void | Handler for destructive button click |
| className | string | Additional CSS class for the component |
| children | React.ReactNode | Optional content to render in the panel |
