import "dotenv/config";
import prisma from "../lib/prisma";

async function cleanupAccounts() {
  try {
    // Delete all accounts and users (for development/testing only)
    await prisma.account.deleteMany({});
    await prisma.session.deleteMany({});
    await prisma.user.deleteMany({});
    
    console.log("✅ All accounts, sessions, and users deleted successfully");
  } catch (error) {
    console.error("❌ Error cleaning up accounts:", error);
  } finally {
    await prisma.$disconnect();
  }
}

cleanupAccounts();

