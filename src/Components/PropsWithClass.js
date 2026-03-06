import { Component } from "react";

class PropsWithClass extends Component{
    render()
{
    return(
        <div>
            <h1>Module name is {this.props.name}</h1>
            <h1>tool is {this.props.tool}</h1>

        </div>
    )
}
}
export default PropsWithClass;