<script lang="ts">
	import { resolve } from '$app/paths';
	import * as Card from '../ui/card/index.ts';

    type Props = {
        title: string,
        description: string | undefined,
        slug: string | undefined
    }

    const {title, description, slug}: Props = $props();
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{title}</Card.Title>
		<Card.Description>{description}</Card.Description>
		<Card.Action>
            <a href={resolve(`blog/${slug}`)}>View Post</a>
        </Card.Action>
	</Card.Header>
	<Card.Content>
		<p>Card Content</p>
	</Card.Content>
	<Card.Footer>
		<p>Card Footer</p>
	</Card.Footer>
</Card.Root>
