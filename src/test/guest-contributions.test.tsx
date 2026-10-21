import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ContributeDialog from '@/components/ContributeDialog';

const { insert, success, error } = vi.hoisted(() => ({ insert: vi.fn(), success: vi.fn(), error: vi.fn() }));
vi.mock('@/hooks/useAuth', () => ({ useAuth: () => ({ user: null }) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { from: () => ({ insert }) } }));
vi.mock('sonner', () => ({ toast: { success, error } }));

describe('guest contributions', () => {
  beforeEach(() => { vi.clearAllMocks(); insert.mockResolvedValue({ error: null }); });

  it('sends a guest note with email to pending admin review without an owner', async () => {
    render(<ContributeDialog open onOpenChange={vi.fn()} actors={[]} initialKind="note" />);
    fireEvent.change(screen.getByPlaceholderText('Share lived-experience context, corrections, or feedback'), { target: { value: 'Please review this community resource.' } });
    fireEvent.change(screen.getByPlaceholderText('So we can follow up — never shown publicly'), { target: { value: 'guest@example.org' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit contribution' }));
    await waitFor(() => expect(insert).toHaveBeenCalledWith(expect.objectContaining({ kind: 'note', status: 'pending', submitted_by: null, payload: { note: 'Please review this community resource.', contact_email: 'guest@example.org' } })));
  });

  it('does not send a guest note without an email', () => {
    render(<ContributeDialog open onOpenChange={vi.fn()} actors={[]} initialKind="note" />);
    fireEvent.change(screen.getByPlaceholderText('Share lived-experience context, corrections, or feedback'), { target: { value: 'Context for review' } });
    fireEvent.submit(screen.getByRole('button', { name: 'Submit contribution' }).closest('form') as HTMLFormElement);
    expect(insert).not.toHaveBeenCalled();
  });

  it('sends a coverage gap without requiring email or sign-in', async () => {
    render(<ContributeDialog open onOpenChange={vi.fn()} actors={[]} initialKind="coverage_gap" />);
    fireEvent.change(screen.getByPlaceholderText('e.g. No orgs serving 2SLGBTQIA+ founders in Atlantic Canada'), { target: { value: 'Rural networks missing' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit contribution' }));
    await waitFor(() => expect(insert).toHaveBeenCalledWith(expect.objectContaining({ kind: 'coverage_gap', submitted_by: null, status: 'pending', payload: { description: 'Rural networks missing' } })));
  });
});