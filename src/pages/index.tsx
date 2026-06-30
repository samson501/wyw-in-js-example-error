import { styled } from "@linaria/react"
import { motion } from "motion/react"
import { Div } from "@/components/Div"

// Note: When Div is defined here instead of imported, it builds fine on Turbopack
// const Div = styled.div`
//   color: blue;
// `

const MotionDiv = motion.create(Div)

const MotionStyledDiv = styled(MotionDiv)`
  color: red;
`

export default function Home() {
  return (
    <MotionStyledDiv>
      <p>
        Example Motion Content
      </p>
    </MotionStyledDiv>
  )
}
