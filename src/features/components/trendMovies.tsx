import { Label } from '#/components/ui/label'
import { imageURL } from '#/services/api'
import type { IMoviesResults } from '#/services/common/movies/types'
import { useTrendMoviesQuery } from '#/services/trendMovies/queries'
import { motion } from 'motion/react'

export const TrendMoviesPage = () => {
  const timeWindow = 'day'
  const { data } = useTrendMoviesQuery(timeWindow)
  return (
    <div className="max-w-7xl mx-auto my-20">
      <Label className="font-sans uppercase font-bold my-4">
        trending Movies
      </Label>

      <div className="flex gap-4 items-center overflow-x-auto no-scrollbar">
        {data?.map((movie: IMoviesResults) => (
          <motion.div
            key={movie.id}
            initial="initial"
            whileHover="hover"
            className="relative h-40 w-64 shrink-0 overflow-hidden group cursor-pointer"
          >
            <img
              src={`${imageURL}${movie.backdrop_path}`}
              alt={movie.title}
              className="size-full object-cover"
            />

            {/* default view */}
            <motion.div
              variants={{
                initial: { opacity: 1, y: 0 },
                hover: { opacity: 0, y: 20 },
              }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex flex-col justify-end px-3 pb-3 text-white"
            >
              <p className="text-base font-normal line-clamp-2">
                {movie.title}
              </p>
            </motion.div>

            {/* when hover */}
            <motion.div
              variants={{
                initial: { opacity: 0 },
                hover: { opacity: 1 },
              }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex flex-col justify-end bg-black/60 px-3 pb-3 text-white"
            >
              <motion.div
                variants={{
                  initial: { opacity: 0, y: 20 },
                  hover: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-base font-normal line-clamp-2">
                  {movie.title}
                </p>

                <div className="flex items-center gap-2 mt-1">
                  <p className="text-[10px] font-medium">
                    ⭐ {movie.vote_average.toFixed(1)}
                  </p>

                  <p className="text-[10px] font-medium">
                    {movie.release_date}
                  </p>

                  <p className="text-[10px] font-medium uppercase">
                    {movie.original_language}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
