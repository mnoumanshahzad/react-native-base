import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ExampleComponent } from '../ExampleComponent';

describe('ExampleComponent', () => {
  it('renders correctly with title', () => {
    const { getByText } = render(
      <ExampleComponent title="Test Title" />
    );
    
    expect(getByText('Test Title')).toBeTruthy();
    expect(getByText('Press Me')).toBeTruthy();
  });

  it('calls onPress when button is pressed', () => {
    const mockOnPress = jest.fn();
    const { getByText } = render(
      <ExampleComponent title="Test Title" onPress={mockOnPress} />
    );
    
    fireEvent.press(getByText('Press Me'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });
}); 