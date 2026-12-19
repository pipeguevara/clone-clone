import { supabase } from "../../supabase";

const CODE_ERROR= '23505';

export const saveSubscriber = async (email: string) => {
    const { error } = await supabase.from('newsletter').insert({ email });

    if (error?.code === CODE_ERROR) {
        return { success: false, message: 'Email already exists' };
    }

    if (error) {
        return { success: false, message: 'Error saving subscriber' };
    }

    return { success: true, message: 'Subscribed successfully' };
} 