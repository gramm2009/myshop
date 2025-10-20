import React from 'react';
import {Card as AntCard} from 'antd';


export default function Card ( {
	brandName,
	categoryName,
	id,
	price,
	productName
} ) {
	return (
		<AntCard title={productName || ""} variant="borderless" style={{width: 300}}>
			<p>Category : {categoryName}</p>
			<p>Brand: {brandName}</p>
			<p>Price: {price}</p>
		</AntCard>
	)
}
