export function getUniversityLogoPath(universityName) {
  // Convert to lowercase and replace special characters
  const cleanName = universityName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '') // Remove special characters except spaces
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
  
  return `/images/universities/${cleanName}.png`;
}

export function getUniversityInitials(universityName) {
  return universityName
    .split(' ')
    .map(word => word[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();
}
