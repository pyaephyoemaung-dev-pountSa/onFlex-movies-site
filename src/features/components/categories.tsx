import { Tabs, TabsList, TabsTrigger } from '#/components/ui/tabs'

type Props = {
  tab: string
  handleTabChange: (tab: string) => void
}
export const Categories = ({ tab, handleTabChange }: Props) => {
  
  return (
    <div>
      <Tabs value={tab} onValueChange={handleTabChange}>
        <TabsList variant="line" className="flex gap-x-3">
          <TabsTrigger value={'movies'} className='text-white'>Movies</TabsTrigger>
          <TabsTrigger value={'tv'} className='text-white'>TV Shows</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
