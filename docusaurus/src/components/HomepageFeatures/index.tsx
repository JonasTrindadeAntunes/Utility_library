import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg?: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
  Img?: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Easy to Integrate',
    //Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    Img: require('@site/static/img/npm_logo.png').default,
    description: (
      <>
        The utility library was built from the ground up to be simple to install and seamlessly integrated into any project. 
        It empowers development teams to quickly enhance their applications with reusable, 
        high-performance methods — saving time and boosting consistency across projects.
      </>
    ),
  },
  {
    title: 'Focus on What Matters',
    //Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    Img: require('@site/static/img/focus.png').default,
    description: (
      <>
        Our utility library lets you focus on building great features, 
        while we handle the repetitive tasks. With a collection of pre-built, reusable methods, 
        you can streamline development and spend more time crafting unique, high-quality user experiences.
      </>
    ),
  },
  {
    title: 'Powered by Modularity',
    //Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    Img: require('@site/static/img/xxx.png').default,
    description: (
      <>
        Extend or customize your applications effortlessly with our frontend utility library. 
        Designed for flexibility, it allows you to build new features or refine existing ones, 
        all while maintaining a consistent structure across projects.
      </>
    ),
  },
];

/*
function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}*/

// se quiser imagens e nao so png
function Feature({title, Svg, Img, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        {Svg ? (
          <Svg className={styles.featureSvg} role="img" />
        ) : Img ? (
          <img src={Img} className={styles.featureImg} alt={title} />
        ) : null}
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
