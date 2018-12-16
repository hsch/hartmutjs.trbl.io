import React, { Component } from "react";
import classNames from "classnames";

import "./components.css";

export class NavBar extends Component {

    static withDelimiters = (arr, delimiter) => {
        if (arr.length === 0) {
            return [];
        }
        return arr.slice(1).reduce(function(xs, x, i) {
            return xs.concat([ delimiter(i), x ]);
        }, [ arr[0] ]);
    };

    render() {
        const { children } = this.props;
        const items = NavBar.withDelimiters(React.Children.toArray(children), (key) => <span key={key}> > </span>);
        return (
            <div id="navbar" className="navbar">{items}</div>
        );
    }
}

export class Footer extends Component {

    render() {
        const { children } = this.props;
        return (
            <div id="footer" class="footer disclaimer">
                {children}
            </div>
        );
    }
}

export class Title extends Component {

    render() {
        const { children } = this.props;
        return (
            <h1 className="title">{children}</h1>
        );
    }
}


export class Panel extends Component {
    render() {
        return (
            <div className="panel">
                <div className="panel-slides"><img src={"/slides.gif"} alt="" /></div>
                <div className="panel-content">{this.props.children}</div>
            </div>
        );
    }
}

export class Link extends Component {

    onClick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        const { href } = this.props;
        if (href.startsWith("https://")) {
            console.info("Old school nav", { href });
            window.location.href = href;
            return;
        }
        if (window.location.pathname === href) {
            console.info("Ignoring navigation.", { href });
            return;
        }
        console.info("Navigating...", { href });
        window.history.pushState({}, "", href);
    };

    render() {
        const { href, title, style, children } = this.props;
        if (href) {
            return (
                <a href={href} title={title} style={style} onClick={this.onClick}>{children}</a>
            );
        }
        else {
            return [children];
        }
    }
}

export class InternalPhoto extends React.PureComponent {

    constructor(props) {
        super(props);
        const { width, height } = this.props;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const src  = canvas.toDataURL();
        this.state = { src, loading: true };
    }

    componentDidMount() {
        const image = new Image();
        const { src  } = this.props;
        image.onload = () => {
            this.setState({ src, loading: false });
        };
        image.src = src;
    }

    render() {
        const { title } = this.props;
        const { src, loading } = this.state;
        const className = classNames({ loading, "with-border": true });
        return (
            <img className={className}
                 src={src}
                 alt={title} />
        );
    }
}

export class InternalLinkPhoto extends Component {

    render() {
        return (
            <Link {...this.props}>
                <InternalPhoto {...this.props} />
            </Link>
        );
    }
}

export class Photo extends Component {

    render() {
        const { children } = this.props;
        if (React.Children.count(children) === 0) {
            return (
                <InternalLinkPhoto {...this.props} />
            );
        }
        else {
            return (
                <div className="album-link">
                    <InternalLinkPhoto {...this.props} />
                    {children}
                </div>
            );
        }
    }
}
