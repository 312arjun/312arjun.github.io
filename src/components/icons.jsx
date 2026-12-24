/* lucide-react has no brand marks, so these two are drawn here. */
const PATHS = {
  github: <path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.200 19.500c.500.100.700-.200.700-.500v-1.700c-2.800.600-3.400-1.300-3.400-1.300-.400-1.200-1.100-1.500-1.100-1.500-.900-.600.100-.600.100-.600 1 .100 1.500 1 1.500 1 .900 1.500 2.300 1.100 2.900.800.100-.600.300-1.100.600-1.300-2.200-.300-4.600-1.100-4.600-5 0-1.100.400-2 1-2.700-.100-.300-.400-1.300.100-2.600 0 0 .800-.300 2.800 1a9.600 9.600 0 0 1 5 0c1.900-1.300 2.700-1 2.700-1 .600 1.400.200 2.400.100 2.600.600.700 1 1.600 1 2.700 0 3.800-2.300 4.700-4.600 4.900.400.300.700.900.700 1.900V21c0 .300.200.600.700.500A10 10 0 0 0 12 2z" />,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.500h.01M12 17v-6M12 13.500c0-3 4.500-3.500 4.500 0V17" /></>,
};

export default function BrandIcon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
