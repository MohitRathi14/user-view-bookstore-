import 'bootstrap/dist/css/bootstrap.min.css'
import NavBar from './NavBar'
import ImageSlider from './ImageSlider'
import HomeCard from './HomeCard'
import Footer from './Footer'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <NavBar />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <section className="mb-8">
          <ImageSlider />
        </section>

        <section>
          <HomeCard />
        </section>
      </main>
    </div>
  )
}

export default App
