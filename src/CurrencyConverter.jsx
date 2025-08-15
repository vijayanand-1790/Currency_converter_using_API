import { useEffect, useState } from 'react'

const CurrencyConverter = () => {

	const [amount, setAmount] = useState(5)
	const [fromCurrency, setFromCurrency] = useState('USD')
	const [toCurrency, setToCurrency] = useState('EUR')
	const [exchangeRate, setExchangeRate] = useState(null)
	const [currencies, setCurrencies] = useState([])

	useEffect(() => {
		const FetchApiData = async () => {
			try {
				const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD')
				const data = await response.json()
				setCurrencies(Object.keys(data.rates))
			}
			catch (error) {
				console.error('error in fetching data', error)
			}
		}
		FetchApiData()
	}, [])

	useEffect(() => {
		const ExchangeRateFunc = async () => {
			if (fromCurrency === toCurrency) {
				setExchangeRate(1)
			}
			try {
				const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`)
				const data = await response.json()
				setExchangeRate(data.rates[toCurrency])
			}
			catch (error) {
				console.error('error fetching data')
			}
		}
		ExchangeRateFunc()

	}, [fromCurrency, toCurrency])

	return (
		<>
			<div className='bg-neutral-800 h-screen flex justify-center items-center overflow-x-hidden'>
				<div className='max-w-3xl flex flex-col justify-center items-center text-center bg-black border-2 shadow-2xl md:space-y-10 space-y-5 border-amber-500 text-white mx-auto md:px-30 px-5 md:py-30 py-10 rounded-2xl'>

					<h3 className='md:text-5xl text-3xl font-extrabold text-yellow-400'>Currency Converter</h3>
					<div className='text-lg pt-8 gap-4'>
						<label htmlFor="">Amount: </label>
						<input className='bg-white text-black pl-2 rounded' type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder='Enter amount...'/>
					</div>


					<div className='mt-5 flex gap-5'>
						<div className='space-x-1'>
							<label htmlFor="">From: </label>
							<select className='bg-white text-black' id="" value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
								{currencies.map((currency) =>
									<option key={currency} value={currency}>{currency}</option>
								)}
							</select>
						</div>

						<div className="space-x-1">
							<label htmlFor="">To: </label>
							<select className='bg-white text-black' id="" value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
								{currencies.map((currency) =>
									<option key={currency} value={currency}>{currency}</option>
								)}
							</select>
						</div>
					</div>

					<div className='mt-5'>
						<p className='text-xl text-black font-semibold bg-white border-4 border-green-500 rounded-xl px-4 py-2'>{amount} {fromCurrency} is equal to {exchangeRate ? (amount * exchangeRate).toFixed(2) : "Error"} {toCurrency}</p>
					</div>
				</div>
			</div>
		</>
	)
}

export default CurrencyConverter