import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function GetFinca() {
  const { data, error } = await supabase
    .from("Finca")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error("obteniendo finca finca:", error);
    throw error;
  }

  return data;
}

export async function GetPersonal() {
  const { data, error } = await supabase
    .from("Personal")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error("obteniendo Personal:", error);
    throw error;
  }

  return data;
}

export async function GetOrdenes() {
  const { data, error } = await supabase
    .from("Ordenes")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    console.error("obteniendo Ordenes:", error);
    throw error;
  }

  return data;
}
