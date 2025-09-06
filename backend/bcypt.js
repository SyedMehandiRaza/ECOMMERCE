import bcrypt from "bcryptjs";

const run = async () => {
  const plain = "satya234";

  const hash = await bcrypt.hash(plain, 10);
  console.log("Hash:", hash);

  const match = await bcrypt.compare(plain, hash);
  console.log("Compare:", match);
};

run();
