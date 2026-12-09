import { Navigation, Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import { useEffect, useRef, useState } from 'react'
import type { Swiper as SwiperType } from 'swiper/types'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Hd,
  Heart,
  Info,
} from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { useLatestMoviesQuery } from '#/services/poster/latestmovies/queries'
import { imageURL } from '#/services/api'
import { Categories } from './components/categories'
import { useLatestTvSeriesQuery } from '#/services/poster/latesttvseries/queries'
import { FeaturedMoviesPage } from './components/featuredMovies'
import { FeaturedTvShowPage } from './components/featuredTvShow'
import type { IMoviesResults } from '#/services/common/movies/types'
import { TrendMoviesPage } from './components/trendMovies'
import { TrendingTvShowPage } from './components/trendTvShow'
import { BestMoviesPage } from './components/bestMovies'
import { BestTvShowPage } from './components/bestTvShow'

export const Home = () => {
  const swiperRef = useRef<SwiperType>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const categories = ['movies', 'tv']
  const [tab, setTab] = useState(categories[0])
  const { data: moviesData } = useLatestMoviesQuery(tab === 'movies')
  const { data: tvSeriesData } = useLatestTvSeriesQuery(tab === 'tv')
  const data = tab === 'movies' ? moviesData : tvSeriesData

  const movies: IMoviesResults[] = Array.isArray(data)
    ? data
    : (data?.results ?? [])
  const handleTabChange = (e: string) => {
    setTab(e)
  }


  const paginationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = paginationRef.current
    if (!container) return
  
    const activeThumbnail = container.children[activeIndex] as HTMLElement
    if (!activeThumbnail) return
  
    const containerRect = container.getBoundingClientRect()
    const thumbnailRect = activeThumbnail.getBoundingClientRect()
  
    const scrollPosition =
      container.scrollLeft +
      thumbnailRect.left -
      containerRect.left -
      container.clientWidth / 2 +
      thumbnailRect.width / 2
  
    container.scrollTo({
      left: scrollPosition,
      behavior: 'smooth',
    })
  }, [activeIndex])
  
  return (
    <>
      <Swiper
        className="relative -mt-20 h-dvh w-full bg-black"
        modules={[Navigation, Autoplay]}
        spaceBetween={1}
        slidesPerView={1}
        navigation={{
          prevEl: '.prev',
          nextEl: '.next',
        }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={movies.length > 1}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
        }}
      >
        {movies.map((movie: IMoviesResults) => (
          <SwiperSlide key={movie.id} className="relative h-full w-full">
            <SlideCard imageurl={`${imageURL}${movie.backdrop_path}`} />
            <div className="relative z-10 flex h-full items-center justify-between px-40">
              <div className="flex flex-col gap-5">
                <h1 className="font-serif text-[#F8FAFC] max-w-xl text-wrap text-6xl uppercase hover:text-shadow-[8px_8px_50px] hover:text-shadow-indigo-500/40 hover:brightness-150">
                  {movie.title || movie.name}
                </h1>

                <div className="flex items-center gap-6">
                  <p className="font-sans text-amber-50">{movie.popularity}</p>
                  <p className="font-sans text-white">{movie.release_date}</p>
                  <p className="font-sans text-white">
                    {movie.original_title || movie.original_name}
                  </p>
                  <p className="font-sans uppercase text-white">
                    {movie.original_language}
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <Link
                    to="/"
                    className="flex items-center gap-2 text-amber-50"
                  >
                    Start watching <ArrowUpRight />
                  </Link>
                  <button type="button" aria-label="More info">
                    <Info className="text-amber-50" />
                  </button>
                  <button type="button" aria-label="Favorite">
                    <Heart className="text-red-600" />
                  </button>
                  <Hd className="text-green-500" />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Navigation Arrows */}
        <div  className="pointer-events-none absolute inset-0 z-50 flex items-center justify-between px-14">
          <button
            type="button"
            className="prev pointer-events-auto cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="size-8 text-amber-50 brightness-50 transition hover:scale-105 hover:brightness-100" />
          </button>
          <button
            type="button"
            className="next pointer-events-auto cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="size-8 text-amber-50 brightness-50 transition hover:scale-105 hover:brightness-100" />
          </button>
        </div>

        {/* Pagination */}
        <div className="absolute w-full bottom-20 z-50">
          <div  ref={paginationRef} className="flex  w-3xl mx-auto overflow-x-auto no-scrollbar   items-center gap-x-4">
            {movies.map((movie, idx) => (
              <button
                key={movie.id}
                aria-label={`Go to ${movie.original_title}`}
                className={`relative h-24 w-16 shrink-0 cursor-pointer overflow-hidden rounded-md transition ${
                  activeIndex === idx
                    ? 'border border-indigo-400 shadow-[8px_8px_50px_8px] shadow-indigo-500/40 brightness-125'
                    : ''
                }`}
                onClick={() => swiperRef.current?.slideToLoop(idx)}
              >
                {activeIndex !== idx && (
                  <div className="absolute inset-0 z-10 bg-black/60" />
                )}
                <img
                  src={`${imageURL}${movie.poster_path}`}
                  className="size-full object-cover"
                  alt={movie.original_title}
                />
              </button>
            ))}
          </div>
        </div>
        <div className="relative bottom-16 z-50 flex items-center justify-center">
          <Categories tab={tab} handleTabChange={handleTabChange} />
        </div>
      </Swiper>
      <FeaturedMoviesPage />
      <FeaturedTvShowPage />
      <TrendMoviesPage />
      <TrendingTvShowPage />
      <BestMoviesPage />
      <BestTvShowPage />
    </>
  )
}

const SlideCard = ({ imageurl }: { imageurl: string }) => {
  return (
    <img
      src={imageurl}
      alt=""
      className="absolute inset-0 h-full w-full object-cover"
      style={{
        maskImage:
          'radial-gradient(ellipse at center, black 1%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse at center, black 1%, transparent 100%)',
      }}
    />
  )
}
