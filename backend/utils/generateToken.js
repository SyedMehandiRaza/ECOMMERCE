import jwt from "jsonwebtoken";

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export default generateToken;


const isWithin24Hours = (deliveredAt) => {
  const now = new Date();
  const diffMs = now - new Date(deliveredAt);
  const diffHours = diffMs / (1000 * 60 * 60);
  return diffHours <= 24;
};
export { isWithin24Hours };