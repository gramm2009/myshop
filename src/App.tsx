import React, { useContext, useState, useMemo, useCallback } from 'react';
import logo from './logo.svg';
import Card from "./Components/Card"
import './App.css';

interface Product {
	brandName: string;
	categoryName: string;
	id: number;
	price: number;
	productName: string;
}

function App () {
	const [ products, setProducts ] = useState<Product[]>( [] );

	const getProduct = useCallback( () => {
		// fetch( 'http://localhost:5168/api/product/getProduct' ) 
		fetch( 'https://myshop-backend-production-ec1c.up.railway.app/api/product/getProduct' )
			.then( res => {
				console.log( "res:", res );

				if ( !res.ok ) {
					throw new Error( 'Network response was not ok' );
				}
				return res.json();
			} )
			.then( data => {
				setProducts( data );
			} )
			.catch( error => {
				console.error( 'Error fetching products:', error );
			} );

	}, [] );

	return (
		<div className="App">
			<header className="App-header">
				<button
					onClick={ getProduct }
				>
					GetProduct
				</button>


				{ products.length > 0 &&
					products.map( product => {
						return (
							<Card
								key={ product.id }
								id={ product.id }
								productName={ product.productName }
								price={ product.price }
								brandName={ product.brandName }
								categoryName={ product.categoryName }
							/> )
					} )
				}


			</header>
		</div>
	);
}

export default App;
