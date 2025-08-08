export default function Footer() {
  return (
    <footer className="text-center py-6 bg-gray-200 dark:bg-gray-800 dark:text-white">
      &copy; {new Date().getFullYear()} InteriorArt. All rights reserved.
    </footer>
  );
}