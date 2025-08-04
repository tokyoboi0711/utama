import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [thumbnailError, setThumbnailError] = useState(false)
  const [currentSection, setCurrentSection] = useState(0)
  const [sectionsVisible, setSectionsVisible] = useState({
    video: true, // Set to true by default so video shows immediately
    birthday: false,
    love: false
  })

  // Debug console log
  useEffect(() => {
    console.log('isPlaying state changed:', isPlaying);
  }, [isPlaying])
  
  const videoSectionRef = useRef(null)
  const birthdaySectionRef = useRef(null)
  const loveSectionRef = useRef(null)
  const progressBarRef = useRef(null)

  // Progress bar animation
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = (scrollTop / docHeight) * 100
      
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${scrolled}%`
      }

      // Update current section
      const sections = [videoSectionRef, birthdaySectionRef, loveSectionRef]
      sections.forEach((ref, index) => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect()
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setCurrentSection(index)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for smooth transitions
  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '0px 0px -100px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionName = entry.target.getAttribute('data-section')
          setSectionsVisible(prev => ({
            ...prev,
            [sectionName]: true
          }))
        }
      })
    }, observerOptions)

    const sections = [
      { ref: videoSectionRef, name: 'video' },
      { ref: birthdaySectionRef, name: 'birthday' },
      { ref: loveSectionRef, name: 'love' }
    ]

    sections.forEach(({ ref, name }) => {
      if (ref.current) {
        ref.current.setAttribute('data-section', name)
        observer.observe(ref.current)
      }
    })

    return () => {
      sections.forEach(({ ref }) => {
        if (ref.current) {
          observer.unobserve(ref.current)
        }
      })
    }
  }, [])

  const handlePlayVideo = () => {
    console.log('Play button clicked, current isPlaying:', isPlaying);
    setIsPlaying(!isPlaying);
  }

  const scrollToSection = (sectionRef) => {
    sectionRef.current?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    })
  }

  return (
    <div className="w-full min-h-screen relative bg-gray-900">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-800 z-50">
        <div 
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 ease-out"
          style={{ width: '0%' }}
        />
      </div>

      {/* Navigation Dots */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 flex space-x-4">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            onClick={() => {
              const refs = [videoSectionRef, birthdaySectionRef, loveSectionRef]
              scrollToSection(refs[index])
            }}
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 hover:scale-125 ${
              currentSection === index 
                ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-600/30' 
                : 'border-gray-400 hover:border-blue-400'
            }`}
          />
        ))}
      </div>
      {/* Section 1: Video Player */}
      <section 
        ref={videoSectionRef}
        data-section="video"
        className={`min-h-screen flex items-center justify-center px-4 py-8 bg-gray-900 relative transition-all duration-700 ease-out opacity-100 translate-y-0`}
      >
        <div className="relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">
              Hi, malva :)       
            </h1>
          </div>

          <div 
            className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] mx-auto group"
            style={{
              width: '400px',
              height: '400px',
              margin: '0 auto',
              position: 'relative'
            }}
          >
            <div 
              className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-800 hover:shadow-blue-500/20 transition-all duration-500 group-hover:scale-105 border-2 border-gray-600"
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#1f2937',
                borderRadius: '16px',
                border: '2px solid #4b5563',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl p-1">
                <div 
                  className="w-full h-full bg-gray-800 rounded-xl overflow-hidden border border-gray-700"
                  style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#1f2937',
                    borderRadius: '12px',
                    border: '1px solid #374151'
                  }}
                >
                  {!isPlaying ? (
                    <div 
                      className="relative w-full h-full bg-gray-800"
                      style={{
                        width: '100%',
                        height: '100%',
                        backgroundColor: '#1f2937',
                        position: 'relative'
                      }}
                    >
                      {!thumbnailError ? (
                        <img 
                          src="https://img.youtube.com/vi/Bsh-rBkXjys/maxresdefault.jpg"
                          alt="Video thumbnail"
                          className="w-full h-full object-cover"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                          onLoad={() => console.log('Thumbnail loaded successfully')}
                          onError={(e) => {
                            console.log('Thumbnail failed to load, trying backup');
                            if (e.target.src.includes('maxresdefault')) {
                              e.target.src = 'https://img.youtube.com/vi/Bsh-rBkXjys/hqdefault.jpg';
                            } else {
                              setThumbnailError(true);
                            }
                          }}
                        />
                      ) : (
                        <div 
                          className="w-full h-full bg-gray-700 flex items-center justify-center border-2 border-dashed border-gray-500"
                          style={{
                            width: '100%',
                            height: '100%',
                            backgroundColor: '#374151',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '2px dashed #6b7280'
                          }}
                        >
                          <div className="text-center text-white">
                            <div className="text-4xl mb-2">🎥</div>
                            <p className="text-lg">Birthday Video</p>
                            <p className="text-sm text-gray-300">Click to play</p>
                          </div>
                        </div>
                      )}
                      <div 
                        className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-sm"
                        style={{
                          position: 'absolute',
                          top: '0',
                          left: '0',
                          right: '0',
                          bottom: '0',
                          backgroundColor: 'rgba(0,0,0,0.5)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <button 
                          className="text-white transition-all duration-300 hover:scale-125 hover:drop-shadow-2xl"
                          onClick={handlePlayVideo}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            padding: '20px'
                          }}
                        >
                          <svg 
                            width="60" 
                            height="60" 
                            viewBox="0 0 24 24" 
                            fill="currentColor"
                            style={{ 
                              filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.8))',
                              transition: 'all 0.3s ease'
                            }}
                          >
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-black">
                      <iframe
                        src="https://www.youtube.com/embed/Bsh-rBkXjys?autoplay=1&controls=1&modestbranding=1&rel=0&showinfo=0"
                        className="w-full h-full"
                        style={{
                          width: '100%',
                          height: '100%',
                          border: 'none'
                        }}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title="Birthday Video"
                        onLoad={() => console.log('YouTube iframe loaded')}
                        onError={() => console.log('YouTube iframe failed to load')}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Birthday Message */}
      <section 
        ref={birthdaySectionRef}
        data-section="birthday"
        className={`min-h-screen flex items-center justify-center py-8 px-4 bg-gradient-to-br from-gray-800 via-gray-800 to-gray-900 relative transition-all duration-700 ease-out ${
          sectionsVisible.birthday ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-4xl mx-auto">
          <div className="backdrop-blur-xl bg-white/5 rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-3xl"/>
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Happy Birthday Malva! 🎉
                </h1>
              </div>
              
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <div className="bg-gray-800/50 rounded-2xl p-6 border-l-4 border-blue-500">
                  <p className="text-sm sm:text-base md:text-lg">
                    Hi Malva, happy Birthday yaaaa! Aku inget kok hehe, selamat ulang tahun. 
                    Mungkin kadonya gak se-special itu, cuma website ginian doang sama video burik. 
                    Yaaa tapi intinya sih aku ingin mengucapkan seluruh perasaan yang mungkin aku 
                    gabisa ekspresiin juga pakai aksiku. Mungkin aku terlihat unaffectionate atau 
                    aku terlihat menjengkelkan hehe, tapi dibalik itu semua aku sangat sayang kok sama kamu.
                  </p>
                </div>
                
                <div className="bg-gray-800/50 rounded-2xl p-6 border-l-4 border-purple-500">
                  <p className="text-sm sm:text-base md:text-lg">
                    Belakangan ini kita juga lagi sama-sama sibuk (sebenernya kamu doang sih yang sibuk) 
                    semangat terus yaaa mengejar TKA, mengejar UTBK, dan mengejar lombamu ituuu. 
                    Oiya ditambah satu acara lagi ya yang kamu pegang itu? Tambah keren! I am really 
                    proud of you, since you are 17 now, you can make KTP (Malva udah punya KTP sekarang jir).
                  </p>
                </div>
                
                <div className="bg-gray-800/50 rounded-2xl p-6 border-l-4 border-green-500">
                  <p className="text-sm sm:text-base md:text-lg">
                    Kamu bener-bener definisi dari Wanita Tangguh (eak) kamu megang banyak banget 
                    kegiatan dan kamu masih bisa handle itu semua dengan baik (walaupun aku tau 
                    kayaknya isi pikiranmu itu isinya paling "tidak sanggup" atau "ngga ah") but 
                    deepdown I know you know that you could make it.
                  </p>
                </div>
                
                <div className="bg-gray-800/50 rounded-2xl p-6 border-l-4 border-pink-500">
                  <p className="text-sm sm:text-base md:text-lg">
                    Kalau kamu ada request kado bilang aja yaaa :'] dan jangan sedih jika nanti di 
                    sekolah ada yang mungkin lupa sama ulang tahun kamu karena mereka juga punya banyak 
                    pikiran juga kokkk :']. Semangat terus yaa mengejar impianmu itu, teruslah mengejar 
                    goal, bermimpi yang akhirnya menjadi goal yang tersusun atas banyaknya tasks, 
                    dibalik tasks itu kamu pasti bisa meraih mimpi kamu eak. SELAMAT ULANG TAHUN ❤️
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Love Declaration */}
      <section 
        ref={loveSectionRef}
        data-section="love"
        className={`min-h-screen flex items-center justify-center px-4 py-8 bg-gray-900 relative transition-all duration-700 ease-out ${
          sectionsVisible.love ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="text-center max-w-4xl mx-auto relative z-10">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-600/20 to-red-600/20 rounded-full text-pink-300 text-sm font-medium mb-6 border border-pink-500/30">
              <span className="w-2 h-2 bg-pink-400 rounded-full animate-pulse"/>
              The Most Important Part
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 bg-gradient-to-r from-pink-400 via-red-400 to-purple-400 bg-clip-text text-transparent">
              I LOVE YOU! 💕
            </h2>
          </div>
          
          <div className="flex justify-center items-center gap-4 md:gap-6 text-3xl md:text-4xl lg:text-5xl mb-8">
            {['💖', '💗', '💕', '💞', '💝'].map((heart, index) => (
              <span 
                key={index} 
                className="text-pink-400 hover:scale-125 transition-transform duration-300 cursor-pointer animate-bounce"
                style={{
                  animationDelay: `${index * 0.2}s`
                }}
              >
                {heart}
              </span>
            ))}
          </div>
          
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-600/30">
            <p className="text-lg md:text-xl lg:text-2xl text-gray-300 font-medium">
              Happy Birthday, My Dearest Malva 🌹
            </p>
          </div>

          <div className="mt-12 opacity-60">
            <p className="text-gray-400 text-sm">
             Made with 💖 just for you
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
