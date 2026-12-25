export default function LogoSiaga() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      width="44"
      height="44"
      aria-hidden="true"
    >
      <rect width="128" height="128" rx="28" fill="#12302B" />

      {/* Route S */}
      <path
        d="M72 30H55
           C37 30 27 39 27 51
           C27 64 39 69 58 69
           H70
           C85 69 93 75 93 85
           C93 96 82 102 65 102
           H29"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Location Pin */}
      <path
        d="M91 16
           C80 16 72 24 72 34
           C72 45 91 61 91 61
           C91 61 110 45 110 34
           C110 24 102 16 91 16Z"
        fill="#FFD97D"
      />

      <circle cx="91" cy="34" r="7" fill="#12302B" />
    </svg>
  );
}