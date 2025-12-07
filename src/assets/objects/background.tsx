import { useTheme } from '../../colors/schemes';

export function Background({ children }: { children?: React.ReactNode }) {
  const { backgroundTheme} = useTheme();
  return (
    <div className={`h-screen w-screen ${backgroundTheme}  grid grid-cols-6 grid-rows-6 gap-4 overflow-x-hidden overflow-y-hidden`}>
      {children}
    </div>
  )
}
