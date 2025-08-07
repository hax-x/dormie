import SearchBar from '@/components/ui/searchBar'
import UniversitySlider from '@/components/ui/popularUni'
import HostelSlider from '@/components/ui/hostelSlider'

export default function Home() {
  return (
    <div className="bg-[#fdf9e4] min-h-screen pt-16">
      <SearchBar/>
      <UniversitySlider/>
      <HostelSlider />
    </div>
  )
}
