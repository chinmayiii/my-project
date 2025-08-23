import Agent from "@/components/Agent";
import { getCurrentUser } from "@/lib/actions/auth.action";
import { redirect } from "next/navigation";

const Page = async () => {
    const user = await getCurrentUser();

    // If there is no user, redirect them to the sign-in page.
    // This prevents the application from crashing.
    if (!user) {
        redirect('/sign-in');
    }

    return (
        <>
            <h3>Interview generation</h3>

            <Agent
                userName={user.name} // The 'user' object is guaranteed to exist here.
                userId={user.id}    // We've already checked that 'user' is not null.
                profileImage={user.profileURL}
                type="generate"
            />
        </>
    );
};

export default Page;