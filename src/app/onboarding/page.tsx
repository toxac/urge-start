import { AuthShell } from '@/components/auth/AuthShell';
import { OnboardingForm } from '@/components/onboarding/OnboardingForm';

export default async function OnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string }>;
}) {
  const resolvedParams = await searchParams;
  const intent = resolvedParams.intent === 'join' ? 'join' : 'try';

  return (
    <AuthShell
      eyebrow="Welcome to the sandbox"
      title="Start from where you actually are."
      description="Set up your profile—and if you feel like it, share a quick note on what life looks like right now. Nothing here is graded."
    >
      <OnboardingForm intent={intent} />
    </AuthShell>
  );
}