import { PureComponent } from 'react'

export default class Header extends PureComponent {
	render() {
		console.log(this.props);
		const count = this.props.count;
		const movies = this.props.movies;
		return (
			<>
			<h2>Header</h2>
			<p>{count}</p>
			<ul>
				{movies.map((movie) => {
					return (
						<li key={movie}>{movie}</li>
					)
				})}
			</ul>
			</>
		)
	}
}
