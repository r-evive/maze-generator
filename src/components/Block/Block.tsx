import React, { useMemo, type CSSProperties } from 'react'


type TBlock = {
	isFilled: boolean;
	isFirst: boolean;
	isLast: boolean;
}

const Block = ({isFilled, isFirst, isLast}: TBlock) => {
	return (
		<div className='maze-block' data-filled={isFilled} data-first={isFirst} data-last={isLast}></div>
	)
}

export default Block