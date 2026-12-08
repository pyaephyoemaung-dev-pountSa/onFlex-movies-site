import { Tabs, TabsList, TabsTrigger } from '#/components/ui/tabs'

type Props = {
  tab: string
  handleTabChange: (tab: string) => void
}
export const Categories = ({ tab, handleTabChange }: Props) => {
  
  return (
    <div>
      <Tabs value={tab} onValueChange={handleTabChange}>
        <TabsList variant="line" className="text-white flex gap-x-3">
          <TabsTrigger value={'movies'}>Movies</TabsTrigger>
          <TabsTrigger value={'tv'}>TV Shows</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
