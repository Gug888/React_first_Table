import React from 'react';
class App extends React.Component {
  constructor() {
    super();
    this.state = {

      users: [
        {
          id: 1, name: "Armen", surname: "Harutyunyan", age: 25, skills: ["HTML", "CSS"], tasks: [{ name: "project1", price: 1500, time: 35, language: ["html", "css"] },
          { name: "project2", price: 1000, time: 20, language: ["html", "js"] },]
        },
        {
          id: 2, name: "Anna", surname: "Hareyan", age: 22, skills: ["HTML", "CSS", "BOOTSTRAP"], tasks: [{ name: "project1", price: 1900, time: 45, language: ["Bootstrap", "css"] },
          { name: "project2", price: 1350, time: 10, language: ["html", "js", "SSAS"] },]
        },
        {
          id: 3, name: "Suren", surname: "Safaryan", age: 20, skills: ["CSS", "BOOTSTRAP"], tasks: [{ name: "project1", price: 1100, time: 45, language: ["Bootstrap", "css", "UI/UX"] },
          { name: "project2", price: 1250, time: 10, language: ["html", "js", 'Ruby'] },]
        }

      ]
    }
  }
  deleteById(id) {
    this.setState({ users: this.state.users.filter(elm => elm.id != id) })
  }
  sortByAge() {
    this.setState({ users: this.state.users.sort((a, b) => a.age - b.age) })
  }
  sortByPrice() {

    this.setState({ users: this.state.users.sort((a, b) => a.tasks.reduce((c, d) => c + d.price, 0) - b.tasks.reduce((c, d) => c + d.price, 0)) });
  }
  render() {
    return (<div>
      <table className='table table-success table-bordered table hover' style={{ fontSize: "19px", fontStyle: "italic" }}>
        <thead>
          <tr style={{ fontSize: "25px" }}>
            <th>Name</th>
            <th>Surname</th>
            <th>Age</th>
            <th>Skills</th>
            <th>Tasks</th>
            <th>Price Sum</th>
            <th>Delete</th>

          </tr>
        </thead>
        <tbody>
          {this.state.users.map(elm => {
            return (<tr key={elm.id}>
              <td>{elm.name}</td>
              <td>{elm.surname}</td>
              <td>{elm.age}</td>
              <td><ul>
                {elm.skills.map((ele, i) =>
                  <li key={i}>{ele}</li>)}</ul></td>
              <td>
                {elm.tasks.map((elm, indexe) => {
                  return (<div key={indexe}>
                    <p style={{ color: "red" }}>{elm.name}</p>
                    <ul>
                      <li>{elm.price}</li>
                      <li>{elm.time}</li>
                      <ol> {elm.language.map((el, ipe) =>
                        <li key={ipe}>{el}</li>)}</ol>

                    </ul>
                  </div>)
                })}
              </td>
              <td>{elm.tasks.reduce(((a, b) => a.price + b.price))}
              </td>
              <td><button className="btn btn-danger" onClick={this.deleteById.bind(this, elm.id)}>&times;</button></td>

            </tr>)

          }


          )}
          <tr>
            <td style={{ fontSize: "24px", fontStyle: "normal" }}>Sorting buttons</td>
            <td>
              <hr></hr>

            </td>
            <td><button className='btn btn-success' onClick={this.sortByAge.bind(this)}>SortByAge</button></td>
            <td>
              <hr></hr>

            </td>
            <td>
              <hr></hr>
            </td>
            <td><button className='btn btn-success' onClick={this.sortByPrice.bind(this)}>SortByPrice</button></td>
            <td><hr></hr></td>
          </tr>

        </tbody>




      </table>
    </div>)
  }
}



export default App;
