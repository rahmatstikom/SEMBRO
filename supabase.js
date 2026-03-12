const SUPABASE_URL = "https://stcztznuepsfrsrhlomv.supabase.co"
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN0Y3p0em51ZXBzZnJzcmhsb212Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzMjE3MDMsImV4cCI6MjA4ODg5NzcwM30.pCPqMHXRSpwDeo-3HtVq15KfAWBTGzNMq6o7gnwG3Oo"

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
)